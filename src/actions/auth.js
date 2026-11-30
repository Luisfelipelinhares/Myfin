"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function friendlyAuthError(error) {
  const message = (error?.message || "").toLowerCase();

  if (message.includes("fetch failed")) {
    return "Falha de conexão com o Supabase. Tente novamente em alguns segundos.";
  }

  if (message.includes("email not confirmed")) {
    return "E-mail ainda não confirmado. Confirme o cadastro ou desative 'Confirm email' no Supabase.";
  }

  if (message.includes("invalid login credentials")) {
    return "E-mail ou senha inválidos.";
  }

  if (message.includes("user already registered")) {
    return "Este e-mail já possui uma conta. Faça login.";
  }

  return error?.message || "Não foi possível concluir a operação.";
}

export async function login(prevState, formData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Preencha e-mail e senha." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: friendlyAuthError(error) };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signup(prevState, formData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!name || !email || password.length < 6) {
    return {
      error: "Informe nome, e-mail válido e senha com pelo menos 6 caracteres.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });

  if (error) {
    return { error: friendlyAuthError(error) };
  }

  // O trigger do schema.sql já cria o perfil. Este upsert é uma rede de segurança
  // caso o SQL ainda não tenha sido executado no projeto Supabase.
  if (data.user) {
    await supabase.from("profiles").upsert(
      { id: data.user.id, name },
      { onConflict: "id" }
    );
  }

  // Com confirmação de e-mail ativa, a sessão ainda não existe.
  if (!data.session) {
    return {
      success:
        "Conta criada! Verifique seu e-mail para confirmar o cadastro antes de entrar.",
    };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}

export async function updateProfile(prevState, formData) {
  const name = String(formData.get("name") || "").trim();

  if (!name) {
    return { error: "O nome não pode ficar em branco." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: existingProfile } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  const result = existingProfile
    ? await supabase.from("profiles").update({ name }).eq("id", user.id)
    : await supabase.from("profiles").insert({ id: user.id, name });

  if (result.error) {
    return { error: `Erro ao atualizar perfil: ${result.error.message}` };
  }

  await supabase.auth.updateUser({ data: { name } });

  revalidatePath("/", "layout");
  return { success: "Nome atualizado com sucesso!" };
}
