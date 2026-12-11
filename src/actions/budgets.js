"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function revalidateBudgetPages() {
  revalidatePath("/dashboard");
  revalidatePath("/relatorios");
  revalidatePath("/minha-conta");
  revalidatePath("/", "layout");
}

export async function saveMonthlyBudget(input = {}) {
  const month = String(input.month || "").trim();
  const amount = Number(String(input.amount ?? "").replace(",", "."));
  const isFixed = Boolean(input.isFixed);

  if (!/^\d{4}-\d{2}$/.test(month)) {
    return { ok: false, error: "Mês inválido para o orçamento." };
  }

  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: "Informe um valor válido maior ou igual a zero." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { data, error } = await supabase
    .from("monthly_budgets")
    .upsert(
      {
        user_id: user.id,
        month,
        amount,
        is_fixed: isFixed,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,month" }
    )
    .select()
    .single();

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidateBudgetPages();
  return { ok: true, data };
}

export async function deleteMonthlyBudget(input = {}) {
  const month = String(input.month || "").trim();

  if (!/^\d{4}-\d{2}$/.test(month)) {
    return { ok: false, error: "Mês inválido." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { error } = await supabase
    .from("monthly_budgets")
    .delete()
    .eq("user_id", user.id)
    .eq("month", month);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidateBudgetPages();
  return { ok: true, month };
}
