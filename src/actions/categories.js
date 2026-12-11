"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from "@/lib/finance";

function revalidateAll() {
  revalidatePath("/dashboard");
  revalidatePath("/movimentacoes");
  revalidatePath("/relatorios");
  revalidatePath("/minha-conta");
  revalidatePath("/", "layout");
}

function validateCategoryInput(input = {}) {
  const name = String(input.name || "").trim();
  const type = input.type === "income" ? "income" : "expense";
  const icon = CATEGORY_ICONS.includes(input.icon) ? input.icon : "Tag";
  const color = /^#[0-9a-fA-F]{6}$/.test(String(input.color || ""))
    ? input.color
    : CATEGORY_COLORS[0];

  if (!name) {
    return { error: "Informe o nome da categoria." };
  }

  if (name.length > 40) {
    return { error: "O nome da categoria deve ter no máximo 40 caracteres." };
  }

  if (name.toLowerCase() === "sem categoria") {
    return { error: "Este nome é reservado pelo sistema." };
  }

  return { value: { name, type, icon, color } };
}

function isDuplicateDefault(name, type) {
  const defaults = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return defaults.some((item) => item.toLowerCase() === name.toLowerCase());
}

async function hasDuplicateCustom(supabase, userId, type, name, excludeId = null) {
  let query = supabase
    .from("categories")
    .select("id, name")
    .eq("user_id", userId)
    .eq("type", type);

  if (excludeId) {
    query = query.neq("id", excludeId);
  }

  const { data, error } = await query;
  if (error) return { error: error.message };

  const duplicate = (data || []).some(
    (item) => item.name.trim().toLowerCase() === name.toLowerCase()
  );

  return { duplicate };
}

export async function createCategory(input) {
  const validated = validateCategoryInput(input);
  if (validated.error) {
    return { ok: false, error: validated.error };
  }

  const { name, type, icon, color } = validated.value;

  if (isDuplicateDefault(name, type)) {
    return { ok: false, error: `A categoria padrão "${name}" já existe.` };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const dupCheck = await hasDuplicateCustom(supabase, user.id, type, name);
  if (dupCheck.error) {
    return { ok: false, error: dupCheck.error };
  }
  if (dupCheck.duplicate) {
    return { ok: false, error: `Já existe uma categoria chamada "${name}".` };
  }

  const { data, error } = await supabase
    .from("categories")
    .insert({ user_id: user.id, name, type, icon, color })
    .select()
    .single();

  if (error) {
    if (error.code === "23505") {
      return { ok: false, error: `Já existe uma categoria chamada "${name}".` };
    }
    return { ok: false, error: error.message };
  }

  revalidateAll();
  return { ok: true, data };
}

export async function updateCategory(input) {
  const id = String(input?.id || "");
  if (!id) {
    return { ok: false, error: "Categoria inválida." };
  }

  const validated = validateCategoryInput(input);
  if (validated.error) {
    return { ok: false, error: validated.error };
  }

  const { name, type, icon, color } = validated.value;

  if (isDuplicateDefault(name, type)) {
    return { ok: false, error: `A categoria padrão "${name}" já existe.` };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { data: existing, error: fetchError } = await supabase
    .from("categories")
    .select("id, name, type")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (fetchError || !existing) {
    return { ok: false, error: "Categoria não encontrada." };
  }

  const dupCheck = await hasDuplicateCustom(supabase, user.id, type, name, id);
  if (dupCheck.error) {
    return { ok: false, error: dupCheck.error };
  }
  if (dupCheck.duplicate) {
    return { ok: false, error: `Já existe uma categoria chamada "${name}".` };
  }

  const { data, error } = await supabase
    .from("categories")
    .update({ name, type, icon, color })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    if (error.code === "23505") {
      return { ok: false, error: `Já existe uma categoria chamada "${name}".` };
    }
    return { ok: false, error: error.message };
  }

  // Atualiza transações vinculadas se o nome mudou
  if (existing.name !== name) {
    await supabase
      .from("transactions")
      .update({ category: name })
      .eq("user_id", user.id)
      .eq("type", existing.type)
      .eq("category", existing.name);
  }

  revalidateAll();
  return { ok: true, data, previousName: existing.name };
}

export async function deleteCategory(input) {
  const id = String(input?.id || "");
  const moveToUncategorized = Boolean(input?.moveToUncategorized);

  if (!id) {
    return { ok: false, error: "Categoria inválida." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  const { data: existing, error: fetchError } = await supabase
    .from("categories")
    .select("id, name, type")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (fetchError || !existing) {
    return { ok: false, error: "Categoria não encontrada." };
  }

  const { count, error: countError } = await supabase
    .from("transactions")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("type", existing.type)
    .eq("category", existing.name);

  if (countError) {
    return { ok: false, error: countError.message };
  }

  if ((count || 0) > 0 && !moveToUncategorized) {
    return {
      ok: false,
      needsConfirmation: true,
      transactionCount: count,
      error: `Existem ${count} movimentação(ões) vinculada(s) a "${existing.name}". Deseja movê-las para "Sem categoria" e excluir?`,
    };
  }

  if ((count || 0) > 0 && moveToUncategorized) {
    const { error: moveError } = await supabase
      .from("transactions")
      .update({ category: "Sem categoria" })
      .eq("user_id", user.id)
      .eq("type", existing.type)
      .eq("category", existing.name);

    if (moveError) {
      return { ok: false, error: moveError.message };
    }
  }

  const { error: deleteError } = await supabase
    .from("categories")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (deleteError) {
    return { ok: false, error: deleteError.message };
  }

  revalidateAll();
  return { ok: true, deletedId: id, deletedName: existing.name, movedCount: count || 0 };
}
