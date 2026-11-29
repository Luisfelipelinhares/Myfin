"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(prevState, formData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Preencha e-mail e senha." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    console.error("Erro no login:", error.message);
    const msg = error.message.toLowerCase();
    if (msg.includes("fetch failed")) {
      return {
        error:
          "Falha de conexão com o Supabase. Tente novamente em alguns segundos.",
      };
    }
    if (msg.includes("email not confirmed")) {
      return {
        error:
          "E-mail ainda não confirmado. Verifique sua caixa de entrada ou desative 'Confirm email' no Supabase.",
      };
    }
    return { error: "E-mail ou senha inválidos." };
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
    options: {
      data: { name },
    },
  });

  if (error) {
    return { error: error.message || "Não foi possível criar a conta." };
  }

  // Se a confirmação de e-mail estiver ativa no Supabase, session vem null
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

  const { error } = await supabase
    .from("profiles")
    .update({ name })
    .eq("id", user.id);

  if (error) {
    return { error: "Erro ao atualizar perfil." };
  }

  revalidatePath("/minha-conta");
  revalidatePath("/dashboard");
  return { success: "Nome atualizado com sucesso!" };
}
