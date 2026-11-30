import { createBrowserClient } from "@supabase/ssr";

/**
 * Cliente Supabase para Client Components ("use client").
 * Usa apenas a chave pública anônima; a segurança vem das políticas RLS.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || !url.startsWith("http")) {
    throw new Error(
      "Supabase não configurado. Copie .env.example para .env.local e preencha a URL e a chave anônima."
    );
  }

  return createBrowserClient(url, key);
}
