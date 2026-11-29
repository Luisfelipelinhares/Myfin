import { redirect } from "next/navigation";
import { UserCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/layout/Navbar";
import ProfileForm from "@/components/layout/ProfileForm";

export default async function MinhaContaPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("name, created_at")
    .eq("id", user.id)
    .single();

  const createdAt = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("pt-BR")
    : "—";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar activePath="/minha-conta" />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Minha Conta</h1>
            <p className="text-sm text-slate-600">
              Área personalizada e restrita ao usuário autenticado.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              Dados da conta
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-slate-500">E-mail</dt>
                <dd className="font-medium text-slate-900">{user.email}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Membro desde</dt>
                <dd className="font-medium text-slate-900">{createdAt}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              Editar perfil
            </h2>
            <ProfileForm initialName={profile?.name || ""} />
          </section>
        </div>
      </main>
    </div>
  );
}
