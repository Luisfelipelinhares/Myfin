import dns from "node:dns";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Evita timeout/fetch failed em Node 18 quando o IPv6 do ambiente não roteia para o Supabase
dns.setDefaultResultOrder("ipv4first");

/**
 * Cria o cliente Supabase para uso em Server Components, Server Actions e Route Handlers.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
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
            // Chamado a partir de Server Component onde set() não é permitido;
            // o middleware cuida da renovação dos cookies de sessão.
          }
        },
      },
    }
  );
}
