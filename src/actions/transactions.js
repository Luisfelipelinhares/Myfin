"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { previousMonthEndDate, validateTransaction } from "@/lib/finance";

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

export async function deleteFixedTransaction(input = {}) {
  const id = String(input.id || "");
  const month = String(input.month || "");
  const mode = input.mode === "end_recurrence" ? "end_recurrence" : "single_month";

  if (!id || !/^\d{4}-\d{2}$/.test(month)) {
    return { ok: false, error: "Dados inválidos para exclusão." };
  }

  const { supabase, user } = await getUserId();
  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { data: existing, error: fetchError } = await supabase
    .from("transactions")
    .select("id, date, excluded_months")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (fetchError || !existing) {
    return { ok: false, error: "Movimentação não encontrada." };
  }

  if (mode === "single_month") {
    const currentExcluded = Array.isArray(existing.excluded_months)
      ? existing.excluded_months
      : [];
    const nextExcluded = [...new Set([...currentExcluded, month])];

    const { data, error } = await supabase
      .from("transactions")
      .update({ excluded_months: nextExcluded })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) {
      return { ok: false, error: friendlyDatabaseError(error) };
    }

    revalidateFinancePages();
    return { ok: true, mode, data };
  }

  // Se o lançamento fixo começou no próprio mês selecionado (ou depois), exclui definitivamente
  const startMonth = String(existing.date || "").slice(0, 7);
  if (startMonth >= month) {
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

    revalidateFinancePages();
    return { ok: true, mode: "deleted", data };
  }

  // Caso contrário, encerra no último dia do mês anterior preservando o histórico
  const endDate = previousMonthEndDate(month);
  const { data, error } = await supabase
    .from("transactions")
    .update({ end_date: endDate })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return { ok: false, error: friendlyDatabaseError(error) };
  }

  revalidateFinancePages();
  return { ok: true, mode, data };
}
