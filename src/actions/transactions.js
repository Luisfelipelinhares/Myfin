"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { validateTransaction } from "@/lib/finance";

function friendlyDatabaseError(error) {
  const message = error?.message || "Erro no banco de dados.";

  if (message.includes("transactions_expense_type_check")) {
    return "Despesas precisam ser classificadas como fixas ou variáveis.";
  }

  if (message.includes("transactions_amount_check")) {
    return "O valor da movimentação deve ser maior que zero.";
  }

  if (message.includes("foreign key")) {
    return "Não foi possível vincular a movimentação ao usuário.";
  }

  return message;
}

function revalidateFinancePages() {
  revalidatePath("/dashboard");
  revalidatePath("/movimentacoes");
  revalidatePath("/relatorios");
  revalidatePath("/", "layout");
}

async function getUserId() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, user: null };
  }

  return { supabase, user };
}

export async function createTransaction(input) {
  const validated = validateTransaction(input);

  if (validated.error) {
    return { ok: false, error: validated.error };
  }

  const { supabase, user } = await getUserId();
  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { data, error } = await supabase
    .from("transactions")
    .insert({ ...validated.value, user_id: user.id })
    .select()
    .single();

  if (error) {
    return { ok: false, error: friendlyDatabaseError(error) };
  }

  revalidateFinancePages();
  return { ok: true, data };
}

export async function updateTransaction(input) {
  const id = String(input?.id || "");

  if (!id) {
    return { ok: false, error: "Movimentação inválida." };
  }

  const validated = validateTransaction(input);

  if (validated.error) {
    return { ok: false, error: validated.error };
  }

  const { supabase, user } = await getUserId();
  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { data, error } = await supabase
    .from("transactions")
    .update(validated.value)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .maybeSingle();

  if (error) {
    return { ok: false, error: friendlyDatabaseError(error) };
  }

  if (!data) {
    return { ok: false, error: "Movimentação não encontrada." };
  }

  revalidateFinancePages();
  return { ok: true, data };
}

export async function deleteTransaction(input) {
  const id = String(input?.id || "");

  if (!id) {
    return { ok: false, error: "Movimentação inválida." };
  }

  const { supabase, user } = await getUserId();
  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { data, error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .maybeSingle();

  if (error) {
    return { ok: false, error: friendlyDatabaseError(error) };
  }

  if (!data) {
    return { ok: false, error: "Movimentação não encontrada." };
  }

  revalidateFinancePages();
  return { ok: true, data };
}
