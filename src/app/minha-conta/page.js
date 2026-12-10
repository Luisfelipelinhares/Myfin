import { redirect } from "next/navigation";
import { CalendarDays, Mail, ShieldCheck, Tags, UserRound } from "lucide-react";
import { getPrivateData } from "@/lib/data";
import { currentMonth, filterByMonth, summarize } from "@/lib/finance";
import Navbar from "@/components/layout/Navbar";
import ProfileForm from "@/components/layout/ProfileForm";
import PageHeader from "@/components/layout/PageHeader";
import CategoryManager from "@/components/categories/CategoryManager";
import MonthlyBudgetCard from "@/components/dashboard/MonthlyBudgetCard";
import ThemeToggle from "@/components/ui/ThemeToggle";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Minha Conta",
};

export default async function MinhaContaPage() {
  const month = currentMonth();
  const { user, profile, transactions, categories, budgets } =
    await getPrivateData({
      month,
      transactionsColumns:
        "amount, type, date, expense_type, is_fixed, end_date, excluded_months",
    });

  if (!user) {
    redirect("/login");
  }

  const monthTotals = summarize(filterByMonth(transactions, month));

  const createdAt = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("pt-BR")
    : "—";

  return (
    <div className="app-shell">
      <Navbar
        activePath="/minha-conta"
        userName={profile?.name}
        userEmail={user.email}
      />

      <div className="lg:pl-64">
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <PageHeader
            eyebrow="Área restrita"
            title="Minha Conta"
            description="Gerencie seu perfil, seu limite mensal de gastos e suas categorias personalizadas."
            action={<ThemeToggle variant="button" />}
          />

          <StaggerContainer className="space-y-6">
            <StaggerItem>
              <div className="grid gap-5 lg:grid-cols-3">
                <section className="card card-hover p-6 lg:col-span-2">
                  <div className="mb-5 flex items-center gap-3.5">
                    <div className="stat-icon-emerald">
                      <UserRound className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-base font-bold text-slate-900">
                        Editar perfil
                      </h2>
                      <p className="text-xs text-slate-500">
                        O nome aparece no painel e na navegação lateral.
                      </p>
                    </div>
                  </div>
                  <ProfileForm initialName={profile?.name || ""} />
                </section>

                <section className="stat-card-hero p-6">
                  <div>
                    <p className="stat-card-label-hero">Identidade e segurança</p>
                    <h2 className="font-display mt-1 text-lg font-bold text-white">
                      Dados da conta
                    </h2>
                  </div>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="mb-1 flex items-center gap-1.5 text-xs text-emerald-200/80">
                        <Mail className="h-3.5 w-3.5" />
                        E-mail autenticado
                      </dt>
                      <dd className="break-all font-semibold text-white">
                        {user.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="mb-1 flex items-center gap-1.5 text-xs text-emerald-200/80">
                        <CalendarDays className="h-3.5 w-3.5" />
                        Membro desde
                      </dt>
                      <dd className="font-semibold tabular-nums text-white">
                        {createdAt}
                      </dd>
                    </div>
                    <div>
                      <dt className="mb-1 flex items-center gap-1.5 text-xs text-emerald-200/80">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Isolamento de dados
                      </dt>
                      <dd>
                        <span className="inline-flex items-center rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/25">
                          RLS ativo no Supabase
                        </span>
                      </dd>
                    </div>
                  </dl>
                </section>
              </div>
            </StaggerItem>

            <StaggerItem>
              <MonthlyBudgetCard
                budgets={budgets}
                month={month}
                totalExpenses={monthTotals.expenses}
              />
            </StaggerItem>

            <StaggerItem>
              <section className="card p-6">
                <div className="mb-5 flex items-center gap-3.5">
                  <div className="stat-icon-emerald">
                    <Tags className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Categorias personalizadas
                    </h2>
                    <p className="text-xs text-slate-500">
                      Cadastre, edite ou exclua suas próprias categorias de
                      receitas e despesas.
                    </p>
                  </div>
                </div>
                <CategoryManager initialCategories={categories} />
              </section>
            </StaggerItem>
          </StaggerContainer>
        </main>
      </div>
    </div>
  );
}
