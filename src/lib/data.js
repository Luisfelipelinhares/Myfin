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
    return { user: null, profile: null, transactions: [] };
  }

  const [profileResult, transactionsResult] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, name, created_at")
      .eq("id", user.id)
      .maybeSingle(),
    buildTransactionsQuery(supabase, user.id, month),
  ]);

  if (profileResult.error) {
    throw new Error(`Erro ao carregar perfil: ${profileResult.error.message}`);
  }

  if (transactionsResult.error) {
    throw new Error(
      `Erro ao carregar movimentações: ${transactionsResult.error.message}`
    );
  }

  return {
    user,
    profile: profileResult.data,
    transactions: transactionsResult.data || [],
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
