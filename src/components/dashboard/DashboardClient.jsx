"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  CircleDollarSign,
  Plus,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
import {
  categoryChartData,
  monthlyChartData,
  shiftMonth,
  summarize,
  transactionAppliesToMonth,
} from "@/lib/finance";
import { useMonthTransactions } from "@/lib/useMonthTransactions";
import PageHeader from "@/components/layout/PageHeader";
import MonthPillPicker from "@/components/layout/MonthPillPicker";
import StatCard from "@/components/dashboard/StatCard";
import MonthlyBudgetCard from "@/components/dashboard/MonthlyBudgetCard";
import {
  DynamicCategoryChart,
  DynamicIncomeExpenseChart,
} from "@/components/charts/DynamicCharts";
import TransactionsTable from "@/components/transactions/TransactionsTable";
import SpotlightCard from "@/components/ui/SpotlightCard";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import {
  deleteFixedTransaction,
  deleteTransaction,
} from "@/actions/transactions";

const TransactionForm = dynamic(
  () => import("@/components/transactions/TransactionForm"),
  { loading: () => <div className="skeleton h-64 w-full" /> }
);

const DeleteFixedModal = dynamic(
  () => import("@/components/transactions/DeleteFixedModal"),
  { ssr: false }
);

export default function DashboardClient({
  initialTransactions = [],
  initialCategories = [],
  initialBudgets = [],
  month: initialMonth,
  userName,
}) {
  const router = useRouter();
  const [historyTransactions, setHistoryTransactions] =
    useState(initialTransactions);
  const [userCategories, setUserCategories] = useState(initialCategories);
  const [budgets, setBudgets] = useState(initialBudgets);
  const [showForm, setShowForm] = useState(false);
  const [pendingDeleteFixed, setPendingDeleteFixed] = useState(null);
  const [deletingFixed, setDeletingFixed] = useState(false);
  const [message, setMessage] = useState("");

  const seedMonths = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) =>
        shiftMonth(initialMonth, -index)
      ),
    [initialMonth]
  );

  const {
    month,
    monthTransactions,
    loadingMonth,
    changeMonth,
    updateCurrentAndInvalidateCache,
  } = useMonthTransactions({
    initialMonth,
    initialTransactions,
    basePath: "/dashboard",
    seedMonths,
  });

  const totals = useMemo(() => summarize(monthTransactions), [monthTransactions]);
  const chartData = useMemo(
    () => monthlyChartData(historyTransactions, month),
    [historyTransactions, month]
  );
  const categories = useMemo(
    () => categoryChartData(monthTransactions, userCategories),
    [monthTransactions, userCategories]
  );

  const firstName = (userName || "usuário").split(" ")[0];
  const incomeCount = monthTransactions.filter(
    (item) => item.type === "income"
  ).length;
  const fixedShare =
    totals.expenses > 0
      ? `${Math.round((totals.fixed / totals.expenses) * 100)}% das saídas`
      : "0% das saídas";
  const variableShare =
    totals.expenses > 0
      ? `${Math.round((totals.variable / totals.expenses) * 100)}% das saídas`
      : "0% das saídas";

  const handleSaved = useCallback(
    (transaction) => {
      setHistoryTransactions((current) => [transaction, ...current]);
      if (transactionAppliesToMonth(transaction, month)) {
        updateCurrentAndInvalidateCache((current) => [transaction, ...current]);
      } else {
        updateCurrentAndInvalidateCache((current) => current);
      }
      setShowForm(false);
      setMessage("Movimentação adicionada. Totais e gráficos atualizados!");
      router.refresh();
    },
    [month, router, updateCurrentAndInvalidateCache]
  );

  const handleDelete = useCallback(
    async (transaction) => {
      const isFixed = Boolean(
        transaction.is_fixed ??
          (transaction.type === "expense" &&
            transaction.expense_type === "fixed")
      );

      if (isFixed) {
        setPendingDeleteFixed(transaction);
        return;
      }

      if (!window.confirm(`Excluir "${transaction.description}"?`)) return;

      const previousHistory = historyTransactions;
      const previousMonth = monthTransactions;

      setHistoryTransactions((current) =>
        current.filter((item) => item.id !== transaction.id)
      );
      updateCurrentAndInvalidateCache(
        (current) => current.filter((item) => item.id !== transaction.id),
        { keepCurrentOnly: true }
      );
      setMessage("Movimentação excluída. Totais e gráficos atualizados!");

      const result = await deleteTransaction({ id: transaction.id });

      if (!result.ok) {
        setHistoryTransactions(previousHistory);
        updateCurrentAndInvalidateCache(previousMonth, { keepCurrentOnly: true });
        setMessage(result.error);
        return;
      }

      router.refresh();
    },
    [
      historyTransactions,
      monthTransactions,
      router,
      updateCurrentAndInvalidateCache,
    ]
  );

  const handleConfirmDeleteFixed = useCallback(
    async (mode) => {
      if (!pendingDeleteFixed) return;
      setDeletingFixed(true);

      const target = pendingDeleteFixed;
      const result = await deleteFixedTransaction({
        id: target.id,
        month,
        mode,
      });

      setDeletingFixed(false);
      setPendingDeleteFixed(null);

      if (!result.ok) {
        setMessage(result.error);
        return;
      }

      if (result.mode === "deleted") {
        setHistoryTransactions((current) =>
          current.filter((item) => item.id !== target.id)
        );
      } else if (result.data) {
        setHistoryTransactions((current) =>
          current.map((item) => (item.id === target.id ? result.data : item))
        );
      }

      updateCurrentAndInvalidateCache((current) =>
        current.filter((item) => item.id !== target.id)
      );

      setMessage(
        mode === "single_month"
          ? `Lançamento removido apenas deste mês.`
          : `Recorrência encerrada a partir deste mês.`
      );
      router.refresh();
    },
    [month, pendingDeleteFixed, router, updateCurrentAndInvalidateCache]
  );

  return (
    <div className="lg:pl-64">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Visão geral"
          title={`Olá, ${firstName}!`}
          description="Acompanhe seu saldo, compare receitas e despesas e veja para onde seu dinheiro está indo."
          action={
            <>
              <MonthPillPicker
                month={month}
                actionPath="/dashboard"
                onMonthChange={changeMonth}
                loading={loadingMonth}
              />
              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                className="btn-primary"
              >
                <Plus className="h-4 w-4" />
                Nova movimentação
              </button>
            </>
          }
        />

        {message && <p className="alert-success mb-5">{message}</p>}

        <AnimatePresence initial={false}>
          {showForm && (
            <m.section
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="card mb-6 p-5 sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Nova movimentação
                </h2>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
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
            </m.section>
          )}
        </AnimatePresence>

        <StaggerContainer className="space-y-5">
          <StaggerItem>
            <section className="stat-grid">
              <StatCard
                label="Saldo atual"
                amount={totals.balance}
                hint="Receitas − despesas"
                badge={totals.balance >= 0 ? "Saldo positivo" : "Atenção"}
                icon={CircleDollarSign}
                tone={totals.balance >= 0 ? "emerald" : "rose"}
                featured
              />
              <StatCard
                label="Receitas"
                amount={totals.income}
                hint="Entradas no período"
                badge={`${incomeCount} ${incomeCount === 1 ? "entrada" : "entradas"}`}
                icon={ArrowUpRight}
                tone="sky"
              />
              <StatCard
                label="Despesas fixas"
                amount={totals.fixed}
                hint="Recorrentes no mês"
                badge={fixedShare}
                icon={ReceiptText}
                tone="amber"
              />
              <StatCard
                label="Despesas variáveis"
                amount={totals.variable}
                hint="Gastos do dia a dia"
                badge={variableShare}
                icon={TrendingUp}
                tone="rose"
              />
            </section>
          </StaggerItem>

          <StaggerItem>
            <MonthlyBudgetCard
              budgets={budgets}
              month={month}
              totalExpenses={totals.expenses}
              onBudgetsChange={setBudgets}
            />
          </StaggerItem>

          <StaggerItem>
            <section className="grid gap-5 xl:grid-cols-2">
              <SpotlightCard as="article" className="card card-hover p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Receitas x despesas
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Comparativo dos últimos 6 meses (inclui lançamentos fixos)
                    </p>
                  </div>
                </div>
                <DynamicIncomeExpenseChart data={chartData} />
              </SpotlightCard>

              <SpotlightCard as="article" className="card card-hover p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Despesas por categoria
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Proporção sobre o total de saídas do mês
                    </p>
                  </div>
                </div>
                <DynamicCategoryChart data={categories} />
              </SpotlightCard>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="card overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Últimas movimentações
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Inclui receitas e despesas recorrentes ativas no mês
                  </p>
                </div>
                <Link
                  href={`/movimentacoes?month=${month}`}
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  Ver todas
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="px-2 py-2 sm:px-4">
                <TransactionsTable
                  transactions={monthTransactions.slice(0, 5)}
                  onDelete={handleDelete}
                  emptyMessage="Nenhuma movimentação neste mês. Cadastre a primeira!"
                />
              </div>
            </section>
          </StaggerItem>
        </StaggerContainer>
      </div>

      <DeleteFixedModal
        transaction={pendingDeleteFixed}
        month={month}
        pending={deletingFixed}
        onSelectMode={handleConfirmDeleteFixed}
        onClose={() => setPendingDeleteFixed(null)}
      />
    </div>
  );
}
