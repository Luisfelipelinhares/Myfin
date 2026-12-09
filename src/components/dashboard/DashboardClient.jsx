"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Form from "next/form";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  CircleDollarSign,
  Plus,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
import {
  categoryChartData,
  filterByMonth,
  formatCurrency,
  formatMonth,
  monthlyChartData,
  monthOptions,
  summarize,
} from "@/lib/finance";
import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import MonthlyBudgetCard from "@/components/dashboard/MonthlyBudgetCard";
import IncomeExpenseChart from "@/components/charts/IncomeExpenseChart";
import CategoryChart from "@/components/charts/CategoryChart";
import TransactionsTable from "@/components/transactions/TransactionsTable";
import TransactionForm from "@/components/transactions/TransactionForm";
import { deleteTransaction } from "@/actions/transactions";

export default function DashboardClient({
  initialTransactions = [],
  initialCategories = [],
  initialBudgets = [],
  month,
  userName,
}) {
  const router = useRouter();
  const [transactions, setTransactions] = useState(initialTransactions);
  const [userCategories, setUserCategories] = useState(initialCategories);
  const [budgets, setBudgets] = useState(initialBudgets);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const visibleTransactions = useMemo(
    () => filterByMonth(transactions, month),
    [transactions, month]
  );
  const totals = useMemo(
    () => summarize(visibleTransactions),
    [visibleTransactions]
  );
  const chartData = useMemo(() => monthlyChartData(transactions), [transactions]);
  const categories = useMemo(
    () => categoryChartData(visibleTransactions, userCategories),
    [visibleTransactions, userCategories]
  );
  const firstName = (userName || "usuário").split(" ")[0];

  function handleSaved(transaction) {
    setTransactions((current) => [transaction, ...current]);
    setShowForm(false);
    setMessage("Movimentação adicionada. Totais e gráficos atualizados!");
    router.refresh();
  }

  async function handleDelete(transaction) {
    if (!window.confirm(`Excluir "${transaction.description}"?`)) return;

    const result = await deleteTransaction({ id: transaction.id });

    if (!result.ok) {
      setMessage(result.error);
      return;
    }

    setTransactions((current) => current.filter((item) => item.id !== transaction.id));
    setMessage("Movimentação excluída. Totais e gráficos atualizados!");
    router.refresh();
  }

  return (
    <div className="lg:pl-64">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Visão geral"
          title={`Olá, ${firstName}!`}
          description="Acompanhe seu saldo, compare receitas e despesas e veja para onde seu dinheiro está indo."
          action={
            <button type="button" onClick={() => setShowForm(true)} className="btn-primary">
              <Plus className="h-4 w-4" />
              Nova movimentação
            </button>
          }
        />

        <div className="card mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <CalendarDays className="h-4 w-4 text-emerald-700" />
            Período: <strong className="text-slate-900">{formatMonth(month)}</strong>
          </div>
          <Form action="/dashboard" className="flex flex-wrap items-center gap-2">
            <select name="month" defaultValue={month} className="input max-w-56" aria-label="Filtrar por mês">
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

        {message && (
          <p className="mb-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {message}
          </p>
        )}

        {showForm && (
          <section className="card mb-6 p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Nova movimentação
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                Fechar
              </button>
            </div>
            <TransactionForm
              userCategories={userCategories}
              onCategoriesChange={setUserCategories}
              onSaved={handleSaved}
              onCancel={() => setShowForm(false)}
            />
          </section>
        )}

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Saldo atual"
            value={formatCurrency(totals.balance)}
            hint="Receitas − despesas"
            icon={CircleDollarSign}
            tone={totals.balance >= 0 ? "emerald" : "rose"}
          />
          <StatCard
            label="Receitas"
            value={formatCurrency(totals.income)}
            hint={`${visibleTransactions.filter((item) => item.type === "income").length} lançamentos`}
            icon={ArrowUpRight}
            tone="sky"
          />
          <StatCard
            label="Despesas fixas"
            value={formatCurrency(totals.fixed)}
            hint="Cadastradas manualmente"
            icon={ReceiptText}
            tone="amber"
          />
          <StatCard
            label="Despesas variáveis"
            value={formatCurrency(totals.variable)}
            hint="Gastos do dia a dia"
            icon={TrendingUp}
            tone="rose"
          />
        </section>

        <MonthlyBudgetCard
          budgets={budgets}
          month={month}
          totalExpenses={totals.expenses}
          onBudgetsChange={setBudgets}
        />

        <section className="mt-6 grid gap-5 xl:grid-cols-2">
          <article className="card p-5 sm:p-6">
            <h2 className="mb-1 text-base font-semibold text-slate-900">
              Receitas x despesas
            </h2>
            <p className="mb-5 text-xs text-slate-500">
              Últimos meses com movimentações cadastradas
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

        <section className="card mt-6 overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Últimas movimentações
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Atualização imediata após criar ou excluir
              </p>
            </div>
            <Link
              href="/movimentacoes"
              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:underline"
            >
              Ver todas
              <ArrowDownRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="px-2 py-2 sm:px-4">
            <TransactionsTable
              transactions={visibleTransactions.slice(0, 5)}
              onDelete={handleDelete}
              emptyMessage="Nenhuma movimentação neste mês. Cadastre a primeira!"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
