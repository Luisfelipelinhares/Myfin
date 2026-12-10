"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  CircleDollarSign,
  FolderKanban,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
import {
  categoryChartData,
  categoryProgressClass,
  formatCurrency,
  formatMonth,
  monthlyChartData,
  shiftMonth,
  summarize,
} from "@/lib/finance";
import { useMonthTransactions } from "@/lib/useMonthTransactions";
import PageHeader from "@/components/layout/PageHeader";
import MonthPillPicker from "@/components/layout/MonthPillPicker";
import StatCard from "@/components/dashboard/StatCard";
import {
  DynamicCategoryChart,
  DynamicIncomeExpenseChart,
} from "@/components/charts/DynamicCharts";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export default function ReportsClient({
  initialTransactions = [],
  initialCategories = [],
  month: initialMonth,
}) {
  const seedMonths = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) =>
        shiftMonth(initialMonth, -index)
      ),
    [initialMonth]
  );

  const { month, monthTransactions, loadingMonth, changeMonth } =
    useMonthTransactions({
      initialMonth,
      initialTransactions,
      basePath: "/relatorios",
      seedMonths,
    });

  const totals = useMemo(() => summarize(monthTransactions), [monthTransactions]);
  const chartData = useMemo(
    () => monthlyChartData(initialTransactions, month),
    [initialTransactions, month]
  );
  const categories = useMemo(
    () => categoryChartData(monthTransactions, initialCategories),
    [monthTransactions, initialCategories]
  );
  const maxCategory = categories[0]?.value || 1;
  const fixedShare =
    totals.expenses > 0
      ? `${Math.round((totals.fixed / totals.expenses) * 100)}% das saídas`
      : "0% das saídas";
  const variableShare =
    totals.expenses > 0
      ? `${Math.round((totals.variable / totals.expenses) * 100)}% das saídas`
      : "0% das saídas";

  return (
    <div className="lg:pl-64">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Análises"
          title="Relatórios"
          description="Compare receitas e despesas e identifique as categorias que mais impactam seu orçamento."
          action={
            <MonthPillPicker
              month={month}
              actionPath="/relatorios"
              onMonthChange={changeMonth}
              loading={loadingMonth}
            />
          }
        />

        <StaggerContainer className="space-y-5">
          <StaggerItem>
            <section className="stat-grid">
              <StatCard
                label="Saldo do período"
                amount={totals.balance}
                hint="Resultado líquido"
                badge={totals.balance >= 0 ? "Superávit" : "Déficit"}
                icon={CircleDollarSign}
                tone={totals.balance >= 0 ? "emerald" : "rose"}
                featured
              />
              <StatCard
                label="Receitas"
                amount={totals.income}
                hint="Total de entradas"
                tone="sky"
                icon={ArrowUpRight}
              />
              <StatCard
                label="Despesas fixas"
                amount={totals.fixed}
                hint="Compromissos mensais"
                badge={fixedShare}
                tone="amber"
                icon={ReceiptText}
              />
              <StatCard
                label="Despesas variáveis"
                amount={totals.variable}
                hint="Consumo variável"
                badge={variableShare}
                tone="rose"
                icon={TrendingUp}
              />
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="grid gap-5 xl:grid-cols-2">
              <article className="card card-hover p-5 sm:p-6">
                <h2 className="font-display mb-1 text-base font-bold text-slate-900">
                  Evolução receitas x despesas
                </h2>
                <p className="mb-5 text-xs text-slate-500">
                  Últimos 6 meses com lançamentos
                </p>
                <DynamicIncomeExpenseChart data={chartData} />
              </article>

              <article className="card card-hover p-5 sm:p-6">
                <h2 className="font-display mb-1 text-base font-bold text-slate-900">
                  Despesas por categoria
                </h2>
                <p className="mb-5 text-xs text-slate-500">
                  Distribuição no período selecionado
                </p>
                <DynamicCategoryChart data={categories} />
              </article>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="grid gap-5 lg:grid-cols-2">
              <article className="card card-hover p-5 sm:p-6">
                <h2 className="font-display mb-4 text-base font-bold text-slate-900">
                  Participação por categoria
                </h2>
                {categories.length ? (
                  <div className="space-y-3.5">
                    {categories.map((item) => {
                      const barPercent = Math.max(
                        4,
                        (item.value / maxCategory) * 100
                      );
                      return (
                        <div key={item.name}>
                          <div className="mb-1.5 flex justify-between text-sm">
                            <span className="font-semibold text-slate-700">
                              {item.name}
                            </span>
                            <strong className="font-display font-bold tabular-nums text-slate-900">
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

              <article className="card card-hover p-5 sm:p-6">
                <h2 className="font-display mb-4 text-base font-bold text-slate-900">
                  Relatórios mensais detalhados
                </h2>
                {chartData.length ? (
                  <ul className="divide-y divide-slate-100">
                    {chartData.map((item) => (
                      <li key={item.month}>
                        <Link
                          href={`/relatorios/${item.month}`}
                          className="flex items-center justify-between rounded-xl px-2.5 py-3 text-sm transition hover:bg-slate-50 hover:text-emerald-700"
                        >
                          <span className="font-semibold capitalize text-slate-700">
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
          </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  );
}
