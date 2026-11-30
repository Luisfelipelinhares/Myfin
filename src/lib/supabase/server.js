import dns from "node:dns";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Evita timeout em ambientes onde o IPv6 não roteia para o Supabase.
dns.setDefaultResultOrder("ipv4first");

/**
 * Cliente Supabase para Server Components, Server Actions e Route Handlers.
 * Os cookies da sessão são sincronizados pelo middleware.
 */
export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || !url.startsWith("http")) {
    throw new Error(
      "Supabase não configurado. Copie .env.example para .env.local e preencha a URL e a chave anônima."
    );
  }

  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Em Server Component o cookie não pode ser gravado;
          // o middleware renova a sessão.
        }
      },
    },
  });
}
