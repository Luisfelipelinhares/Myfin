import { createClient } from "@/lib/supabase/server";
import { monthToRange } from "@/lib/finance";

const DEFAULT_TRANSACTION_COLUMNS =
  "id, description, amount, type, category, expense_type, is_fixed, end_date, excluded_months, date, created_at";

/**
 * Busca usuário e apenas os recursos solicitados no Supabase em paralelo.
 * Inclui lançamentos normais do período e lançamentos fixos ativos (receitas/despesas).
 */
export async function getPrivateData({
  month = null,
  fromDate = null,
  toDate = null,
  includeProfile = true,
  includeCategories = true,
  includeBudgets = true,
  transactionsColumns = DEFAULT_TRANSACTION_COLUMNS,
} = {}) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      user: null,
      profile: null,
      transactions: [],
      categories: [],
      budgets: [],
    };
  }

  const resolvedEmpty = { data: null, error: null };

  const [profileResult, transactionsResult, categoriesResult, budgetsResult] =
    await Promise.all([
      includeProfile
        ? supabase
            .from("profiles")
            .select("id, name, created_at")
            .eq("id", user.id)
            .maybeSingle()
        : Promise.resolve(resolvedEmpty),
      buildTransactionsQuery(supabase, user.id, {
        month,
        fromDate,
        toDate,
        columns: transactionsColumns,
      }),
      includeCategories
        ? supabase
            .from("categories")
            .select("id, name, type, icon, color, created_at")
            .eq("user_id", user.id)
            .order("name", { ascending: true })
        : Promise.resolve({ data: [], error: null }),
      includeBudgets
        ? supabase
            .from("monthly_budgets")
            .select("id, month, amount, is_fixed, updated_at")
            .eq("user_id", user.id)
            .order("month", { ascending: true })
        : Promise.resolve({ data: [], error: null }),
    ]);

  if (profileResult.error) {
    throw new Error(`Erro ao carregar perfil: ${profileResult.error.message}`);
  }

  if (transactionsResult.error) {
    throw new Error(
      `Erro ao carregar movimentações: ${transactionsResult.error.message}`
    );
  }

  const categories = categoriesResult.error ? [] : categoriesResult.data || [];
  const budgets = budgetsResult.error ? [] : budgetsResult.data || [];

  let transactions = transactionsResult.data || [];
  if (month) {
    transactions = transactions.filter(
      (item) =>
        !(Array.isArray(item.excluded_months) && item.excluded_months.includes(month))
    );
  }

  return {
    user,
    profile: profileResult.data,
    transactions,
    categories,
    budgets,
  };
}

function buildTransactionsQuery(
  supabase,
  userId,
  { month, fromDate, toDate, columns }
) {
  let query = supabase
    .from("transactions")
    .select(columns)
    .eq("user_id", userId)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  const range = monthToRange(month);

  if (range) {
    query = query.or(
      `and(is_fixed.eq.false,date.gte.${range.start},date.lte.${range.end}),and(is_fixed.eq.true,date.lte.${range.end},or(end_date.is.null,end_date.gte.${range.start}))`
    );
  } else if (fromDate) {
    query = query.or(
      `and(is_fixed.eq.false,date.gte.${fromDate}),and(is_fixed.eq.true,or(end_date.is.null,end_date.gte.${fromDate}))`
    );
    if (toDate) {
      query = query.lte("date", toDate);
    }
  } else if (toDate) {
    query = query.lte("date", toDate);
  }

  return query;
}
