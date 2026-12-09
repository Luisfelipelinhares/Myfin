"use client";

import { useMemo } from "react";
import Link from "next/link";
import Form from "next/form";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  FolderKanban,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
import {
  categoryChartData,
  categoryProgressClass,
  filterByMonth,
  formatCurrency,
  formatMonth,
  monthlyChartData,
  monthOptions,
  summarize,
} from "@/lib/finance";
import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import IncomeExpenseChart from "@/components/charts/IncomeExpenseChart";
import CategoryChart from "@/components/charts/CategoryChart";

export default function ReportsClient({
  initialTransactions = [],
  initialCategories = [],
  month,
}) {
  const visible = useMemo(
    () => filterByMonth(initialTransactions, month),
    [initialTransactions, month]
  );
  const totals = useMemo(() => summarize(visible), [visible]);
  const chartData = useMemo(
    () => monthlyChartData(initialTransactions),
    [initialTransactions]
  );
  const categories = useMemo(
    () => categoryChartData(visible, initialCategories),
    [visible, initialCategories]
  );
  const maxCategory = categories[0]?.value || 1;

  return (
    <div className="lg:pl-64">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Análises"
          title="Relatórios"
          description="Compare receitas e despesas e identifique as categorias que mais impactam seu orçamento."
        />

        <div className="card mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <CalendarDays className="h-4 w-4 text-emerald-700" />
            Período selecionado:{" "}
            <strong className="text-slate-900">{formatMonth(month)}</strong>
          </div>
          <Form action="/relatorios" className="flex flex-wrap items-center gap-2">
            <select
              name="month"
              defaultValue={month}
              className="input max-w-56"
              aria-label="Filtrar por mês"
            >
              {monthOptions().map((option) => (
                <option key={option} value={option}>
                  {formatMonth(option)}
                </option>
              ))}
            </select>
            <button type="submit" className="btn-secondary">
              Filtrar
            </button>
          </Form>
        </div>

        <section className="stat-grid">
          <StatCard
            label="Saldo do período"
            value={formatCurrency(totals.balance)}
            hint="Resultado líquido"
            icon={CircleDollarSign}
            tone={totals.balance >= 0 ? "emerald" : "rose"}
            featured
          />
          <StatCard
            label="Receitas"
            value={formatCurrency(totals.income)}
            hint="Total de entradas"
            tone="sky"
            icon={ArrowUpRight}
          />
          <StatCard
            label="Despesas fixas"
            value={formatCurrency(totals.fixed)}
            hint="Compromissos mensais"
            tone="amber"
            icon={ReceiptText}
          />
          <StatCard
            label="Despesas variáveis"
            value={formatCurrency(totals.variable)}
            hint="Consumo variável"
            tone="rose"
            icon={TrendingUp}
          />
        </section>

        <section className="mt-6 grid gap-5 xl:grid-cols-2">
          <article className="card p-5 sm:p-6">
            <h2 className="mb-1 text-base font-semibold text-slate-900">
              Evolução receitas x despesas
            </h2>
            <p className="mb-5 text-xs text-slate-500">
              Últimos 6 meses com lançamentos
            </p>
            <IncomeExpenseChart data={chartData} />
          </article>

          <article className="card p-5 sm:p-6">
            <h2 className="mb-1 text-base font-semibold text-slate-900">
              Despesas por categoria
            </h2>
            <p className="mb-5 text-xs text-slate-500">
              Distribuição no período selecionado
            </p>
            <CategoryChart data={categories} />
          </article>
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="card p-5 sm:p-6">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              Participação por categoria
            </h2>
            {categories.length ? (
              <div className="space-y-3.5">
                {categories.map((item) => {
                  const barPercent = Math.max(4, (item.value / maxCategory) * 100);
                  return (
                    <div key={item.name}>
                      <div className="mb-1.5 flex justify-between text-sm">
                        <span className="font-medium text-slate-700">
                          {item.name}
                        </span>
                        <strong className="font-semibold tabular-nums text-slate-900">
                          {formatCurrency(item.value)}
                        </strong>
                      </div>
                      <progress
                        className={`progress-bar h-2 ${categoryProgressClass(item.color)}`}
                        value={barPercent}
                        max={100}
                        aria-label={`Participação de ${item.name}`}
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state py-8">
                <div className="empty-state-icon">
                  <FolderKanban className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-slate-600">
                  Sem despesas cadastradas neste período.
                </p>
              </div>
            )}
          </article>

          <article className="card p-5 sm:p-6">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              Relatórios mensais detalhados
            </h2>
            {chartData.length ? (
              <ul className="divide-y divide-slate-100">
                {chartData.map((item) => (
                  <li key={item.month}>
                    <Link
                      href={`/relatorios/${item.month}`}
                      className="flex items-center justify-between rounded-xl px-2 py-3 text-sm transition hover:bg-slate-50 hover:text-emerald-700"
                    >
                      <span className="font-semibold text-slate-700">
                        {formatMonth(item.month)}
                      </span>
                      <span className="flex items-center gap-2 font-medium tabular-nums text-slate-500">
                        {formatCurrency(item.income + item.expenses)}
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state py-8">
                <p className="text-sm font-medium text-slate-600">
                  Cadastre movimentações para gerar relatórios mensais.
                </p>
              </div>
            )}
          </article>
        </section>
      </div>
    </div>
  );
}
