import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CircleDollarSign,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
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
import {
  DynamicCategoryChart,
  DynamicIncomeExpenseChart,
} from "@/components/charts/DynamicCharts";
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

  const { user, profile, transactions, categories: userCategories } =
    await getPrivateData({
      fromDate: `${mes.slice(0, 4)}-01-01`,
      includeBudgets: false,
    });

  if (!user) {
    redirect("/login");
  }

  const visible = filterByMonth(transactions, mes);
  const totals = summarize(visible);
  const categories = categoryChartData(visible, userCategories);
  const chartData = monthlyChartData(transactions);

  return (
    <div className="app-shell">
      <Navbar
        activePath="/relatorios"
        userName={profile?.name}
        userEmail={user.email}
      />

      <div className="lg:pl-64">
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/relatorios"
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para relatórios
          </Link>

          <PageHeader
            eyebrow="Relatório mensal"
            title={`Relatório de ${formatMonth(mes)}`}
            description="Página individual gerada a partir do parâmetro da URL."
          />

          <section className="stat-grid">
            <StatCard
              label="Saldo"
              amount={totals.balance}
              hint="Resultado do mês"
              icon={CircleDollarSign}
              tone={totals.balance >= 0 ? "emerald" : "rose"}
              featured
            />
            <StatCard
              label="Receitas"
              amount={totals.income}
              hint="Entradas no mês"
              tone="sky"
              icon={ArrowUpRight}
            />
            <StatCard
              label="Despesas fixas"
              amount={totals.fixed}
              hint="Compromissos fixos"
              tone="amber"
              icon={ReceiptText}
            />
            <StatCard
              label="Despesas variáveis"
              amount={totals.variable}
              hint="Gastos variáveis"
              tone="rose"
              icon={TrendingUp}
            />
          </section>

        <section className="mt-6 grid gap-5 xl:grid-cols-2">
          <article className="card p-5 sm:p-6">
            <h2 className="mb-5 text-base font-semibold text-slate-900">
              Receitas x despesas
            </h2>
            <DynamicIncomeExpenseChart data={chartData} />
          </article>
          <article className="card p-5 sm:p-6">
            <h2 className="mb-5 text-base font-semibold text-slate-900">
              Categorias do mês
            </h2>
            <DynamicCategoryChart data={categories} />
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
    </div>
  );
}
