"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import { Plus, RefreshCw, Search } from "lucide-react";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  formatMonth,
  summarize,
  transactionAppliesToMonth,
} from "@/lib/finance";
import { useMonthTransactions } from "@/lib/useMonthTransactions";
import PageHeader from "@/components/layout/PageHeader";
import MonthPillPicker from "@/components/layout/MonthPillPicker";
import TransactionsTable from "@/components/transactions/TransactionsTable";
import AnimatedCurrency from "@/components/ui/AnimatedCurrency";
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

export default function TransactionsManager({
  initialTransactions = [],
  initialCategories = [],
  month: initialMonth,
}) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDeleteFixed, setPendingDeleteFixed] = useState(null);
  const [deletingFixed, setDeletingFixed] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const {
    month,
    monthTransactions,
    loadingMonth,
    changeMonth,
    updateCurrentAndInvalidateCache,
    replaceCurrentCache,
  } = useMonthTransactions({
    initialMonth,
    initialTransactions,
    basePath: "/movimentacoes",
  });

  const allCategoryOptions = useMemo(
    () =>
      [
        ...new Set([
          ...categories.map((cat) => cat.name),
          ...EXPENSE_CATEGORIES,
          ...INCOME_CATEGORIES,
          "Sem categoria",
        ]),
      ].sort((a, b) => a.localeCompare(b)),
    [categories]
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return monthTransactions.filter((transaction) => {
      if (categoryFilter && transaction.category !== categoryFilter) {
        return false;
      }
      if (!term) return true;
      return `${transaction.description} ${transaction.category}`
        .toLowerCase()
        .includes(term);
    });
  }, [monthTransactions, categoryFilter, search]);

  const totals = useMemo(
    () => summarize(monthTransactions),
    [monthTransactions]
  );

  const handleSaved = useCallback(
    (transaction) => {
      updateCurrentAndInvalidateCache((current) => {
        const applies = transactionAppliesToMonth(transaction, month);
        if (editing) {
          return applies
            ? current.map((item) =>
                item.id === transaction.id ? transaction : item
              )
            : current.filter((item) => item.id !== transaction.id);
        }
        return applies ? [transaction, ...current] : current;
      });
      setEditing(null);
      setShowForm(false);
      setMessage(
        editing ? "Movimentação atualizada!" : "Movimentação adicionada!"
      );
      router.refresh();
    },
    [editing, month, router, updateCurrentAndInvalidateCache]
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

      const previous = monthTransactions;
      updateCurrentAndInvalidateCache(
        (current) => current.filter((item) => item.id !== transaction.id),
        { keepCurrentOnly: true }
      );
      setMessage("Movimentação excluída.");

      const result = await deleteTransaction({ id: transaction.id });

      if (!result.ok) {
        updateCurrentAndInvalidateCache(previous, { keepCurrentOnly: true });
        setMessage(result.error);
        return;
      }

      router.refresh();
    },
    [monthTransactions, router, updateCurrentAndInvalidateCache]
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

      updateCurrentAndInvalidateCache((current) =>
        current.filter((item) => item.id !== target.id)
      );
      setMessage(
        mode === "single_month"
          ? "Lançamento removido apenas deste mês."
          : "Recorrência encerrada a partir deste mês."
      );
      router.refresh();
    },
    [month, pendingDeleteFixed, router, updateCurrentAndInvalidateCache]
  );

  const openEdit = useCallback((transaction) => {
    setEditing(transaction);
    setShowForm(true);
    setMessage("");
  }, []);

  const closeForm = useCallback(() => {
    setEditing(null);
    setShowForm(false);
  }, []);

  async function refreshFromApi() {
    setRefreshing(true);
    setMessage("");

    try {
      const response = await fetch(
        `/api/transactions${month ? `?month=${month}` : ""}`,
        { cache: "no-store" }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Não foi possível atualizar.");
      }

      replaceCurrentCache(data.transactions);
      setMessage("Lista sincronizada com a API.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <div className="lg:pl-64">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Lançamentos"
          title="Movimentações"
          description="Cadastre, edite e exclua receitas, despesas fixas e despesas variáveis."
          action={
            <>
              <MonthPillPicker
                month={month}
                actionPath="/movimentacoes"
                onMonthChange={changeMonth}
                loading={loadingMonth}
              />
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setShowForm((prev) => !prev);
                }}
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
                  {editing ? "Editar movimentação" : "Nova movimentação"}
                </h2>
                <button
                  type="button"
                  onClick={closeForm}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Fechar
                </button>
              </div>
              <TransactionForm
                key={editing?.id || "new"}
                initialData={editing}
                userCategories={categories}
                onCategoriesChange={setCategories}
                onSaved={handleSaved}
                onCancel={closeForm}
              />
            </m.section>
          )}
        </AnimatePresence>

        <StaggerContainer className="space-y-5">
          <StaggerItem>
            <div className="grid gap-3.5 sm:grid-cols-3">
              <div className="card card-hover px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Receitas no período
                </p>
                <div className="font-display mt-1.5 text-xl font-extrabold text-emerald-700">
                  <AnimatedCurrency value={totals.income} />
                </div>
              </div>
              <div className="card card-hover px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Despesas no período
                </p>
                <div className="font-display mt-1.5 text-xl font-extrabold text-rose-700">
                  <AnimatedCurrency value={totals.expenses} />
                </div>
              </div>
              <div className="stat-card-hero px-5 py-4">
                <p className="stat-card-label-hero">Saldo no período</p>
                <div className="font-display mt-1.5 text-xl font-extrabold text-white">
                  <AnimatedCurrency value={totals.balance} hero />
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <section className="card overflow-hidden">
              <div className="flex flex-col gap-3 border-b border-slate-200/80 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="font-display text-base font-bold capitalize text-slate-900">
                    {formatMonth(month)}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {filtered.length} de {monthTransactions.length} lançamento(s)
                    exibido(s)
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <select
                    value={categoryFilter}
                    onChange={(event) => setCategoryFilter(event.target.value)}
                    aria-label="Filtrar por categoria"
                    className="input sm:w-48"
                  >
                    <option value="">Todas as categorias</option>
                    {allCategoryOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>

                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Buscar descrição ou categoria"
                      className="input pl-9 sm:w-64"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={refreshFromApi}
                    disabled={refreshing}
                    className="btn-secondary shrink-0"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
                    />
                    {refreshing ? "Atualizando..." : "Sincronizar"}
                  </button>
                </div>
              </div>

              <div className="px-2 py-2 sm:px-4">
                <TransactionsTable
                  transactions={filtered}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                  emptyMessage={
                    search || categoryFilter
                      ? "Nenhum lançamento corresponde aos filtros aplicados."
                      : "Nenhuma movimentação neste mês."
                  }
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
