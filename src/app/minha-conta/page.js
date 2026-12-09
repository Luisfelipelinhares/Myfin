import { redirect } from "next/navigation";
import { CalendarDays, Mail, ShieldCheck, Tags, UserRound } from "lucide-react";
import { getPrivateData } from "@/lib/data";
import { currentMonth, filterByMonth, summarize } from "@/lib/finance";
import Navbar from "@/components/layout/Navbar";
import ProfileForm from "@/components/layout/ProfileForm";
import PageHeader from "@/components/layout/PageHeader";
import CategoryManager from "@/components/categories/CategoryManager";
import MonthlyBudgetCard from "@/components/dashboard/MonthlyBudgetCard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Minha Conta",
};

export default async function MinhaContaPage() {
  const month = currentMonth();
  const { user, profile, transactions, categories, budgets } =
    await getPrivateData({ month: null });

  if (!user) {
    redirect("/login");
  }

  const monthTotals = summarize(filterByMonth(transactions, month));

  const createdAt = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("pt-BR")
    : "—";

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar
        activePath="/minha-conta"
        userName={profile?.name}
        userEmail={user.email}
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:pl-72">
        <PageHeader
          eyebrow="Área restrita"
          title="Minha Conta"
          description="Seus dados pessoais ficam visíveis somente para você."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <section className="card p-6 lg:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <UserRound className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Editar perfil
                </h2>
                <p className="text-xs text-slate-500">
                  O nome aparece no painel e na navegação.
                </p>
              </div>
            </div>
            <ProfileForm initialName={profile?.name || ""} />
          </section>

          <section className="card p-6">
            <h2 className="mb-5 text-base font-semibold text-slate-900">
              Dados da conta
            </h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="mb-1 flex items-center gap-1.5 text-slate-500">
                  <Mail className="h-3.5 w-3.5" />
                  E-mail
                </dt>
                <dd className="break-all font-medium text-slate-900">
                  {user.email}
                </dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-1.5 text-slate-500">
                  <CalendarDays className="h-3.5 w-3.5" />
                  Membro desde
                </dt>
                <dd className="font-medium text-slate-900">{createdAt}</dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-1.5 text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Proteção
                </dt>
                <dd className="font-medium text-emerald-700">
                  RLS ativo no Supabase
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <MonthlyBudgetCard
          budgets={budgets}
          month={month}
          totalExpenses={monthTotals.expenses}
        />

        <section className="card mt-6 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Tags className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Categorias personalizadas
              </h2>
              <p className="text-xs text-slate-500">
                Cadastre, edite ou exclua suas próprias categorias de receitas e
                despesas.
              </p>
            </div>
          </div>
          <CategoryManager initialCategories={categories} />
        </section>
      </main>
    </div>
  );
}
