import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { getPrivateData } from "@/lib/data";
import {
  categoryChartData,
  filterByMonth,
  formatCurrency,
  formatMonth,
  monthlyChartData,
  summarize,
} from "@/lib/finance";
import Navbar from "@/components/layout/Navbar";
import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import IncomeExpenseChart from "@/components/charts/IncomeExpenseChart";
import CategoryChart from "@/components/charts/CategoryChart";
import TransactionsTable from "@/components/transactions/TransactionsTable";

// Dados financeiros são privados: não devem ser pré-renderizados nem cacheados.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Relatório mensal",
};

export default async function RelatorioMesPage({ params }) {
  const { mes } = await params;

  if (!/^\d{4}-\d{2}$/.test(mes)) {
    notFound();
  }

  const { user, profile, transactions } = await getPrivateData({ month: null });

  if (!user) {
    redirect("/login");
  }

  const visible = filterByMonth(transactions, mes);
  const totals = summarize(visible);
  const categories = categoryChartData(visible);
  const chartData = monthlyChartData(transactions);

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar
        activePath="/relatorios"
        userName={profile?.name}
        userEmail={user.email}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:pl-64">
        <Link
          href="/relatorios"
          className="mb-5 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para relatórios
        </Link>

        <PageHeader
          eyebrow="Rota dinâmica"
          title={`Relatório de ${formatMonth(mes)}`}
          description="Página individual gerada a partir do parâmetro da URL."
        />

        <div className="mb-6 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0" />
          Esta rota não usa geração estática: dados pessoais não podem ser
          pré-renderizados. O SSG/ISR é demonstrado nas páginas públicas de estudo.
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Saldo" value={formatCurrency(totals.balance)} icon={LockKeyhole} />
          <StatCard label="Receitas" value={formatCurrency(totals.income)} tone="sky" icon={LockKeyhole} />
          <StatCard label="Despesas fixas" value={formatCurrency(totals.fixed)} tone="amber" icon={LockKeyhole} />
          <StatCard label="Despesas variáveis" value={formatCurrency(totals.variable)} tone="rose" icon={LockKeyhole} />
        </section>

        <section className="mt-6 grid gap-5 xl:grid-cols-2">
          <article className="card p-5 sm:p-6">
            <h2 className="mb-5 text-base font-semibold text-slate-900">
              Receitas x despesas
            </h2>
            <IncomeExpenseChart data={chartData} />
          </article>
          <article className="card p-5 sm:p-6">
            <h2 className="mb-5 text-base font-semibold text-slate-900">
              Categorias do mês
            </h2>
            <CategoryChart data={categories} />
          </article>
        </section>

        <section className="card mt-6 overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
            <h2 className="text-base font-semibold text-slate-900">
              {visible.length} lançamentos em {formatMonth(mes)}
            </h2>
          </div>
          <div className="px-2 py-2 sm:px-4">
            <TransactionsTable transactions={visible} />
          </div>
        </section>
      </main>
    </div>
  );
}
