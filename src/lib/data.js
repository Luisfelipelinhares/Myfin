import { createClient } from "@/lib/supabase/server";
import { monthToRange } from "@/lib/finance";

/**
 * Busca usuário, perfil e movimentações no Supabase.
 * O filtro user_id garante que o usuário veja somente seus próprios dados.
 * As políticas RLS no banco reforçam essa regra no servidor.
 */
export async function getPrivateData({ month } = {}) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { user: null, profile: null, transactions: [], categories: [], budgets: [] };
  }

  const [profileResult, transactionsResult, categoriesResult, budgetsResult] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id, name, created_at")
        .eq("id", user.id)
        .maybeSingle(),
      buildTransactionsQuery(supabase, user.id, month),
      supabase
        .from("categories")
        .select("id, name, type, icon, color, created_at")
        .eq("user_id", user.id)
        .order("name", { ascending: true }),
      supabase
        .from("monthly_budgets")
        .select("id, month, amount, is_fixed, updated_at")
        .eq("user_id", user.id)
        .order("month", { ascending: true }),
    ]);

  if (profileResult.error) {
    throw new Error(`Erro ao carregar perfil: ${profileResult.error.message}`);
  }

  if (transactionsResult.error) {
    throw new Error(
      `Erro ao carregar movimentações: ${transactionsResult.error.message}`
    );
  }

  // Se as tabelas opcionais ainda não existirem no banco, retorna lista vazia sem quebrar o app
  const categories = categoriesResult.error ? [] : categoriesResult.data || [];
  const budgets = budgetsResult.error ? [] : budgetsResult.data || [];

  return {
    user,
    profile: profileResult.data,
    transactions: transactionsResult.data || [],
    categories,
    budgets,
  };
}

function buildTransactionsQuery(supabase, userId, month) {
  let query = supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  const range = monthToRange(month);

  if (range) {
    query = query.gte("date", range.start).lte("date", range.end);
  }

  return query;
}
