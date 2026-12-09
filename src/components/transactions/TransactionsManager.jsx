"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Form from "next/form";
import { Plus, RefreshCw, Search } from "lucide-react";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  filterByMonth,
  formatCurrency,
  formatMonth,
  monthOptions,
  summarize,
} from "@/lib/finance";
import PageHeader from "@/components/layout/PageHeader";
import TransactionForm from "@/components/transactions/TransactionForm";
import TransactionsTable from "@/components/transactions/TransactionsTable";
import { deleteTransaction } from "@/actions/transactions";

export default function TransactionsManager({
  initialTransactions = [],
  initialCategories = [],
  month,
}) {
  const router = useRouter();
  const [transactions, setTransactions] = useState(initialTransactions);
  const [categories, setCategories] = useState(initialCategories);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [refreshing, setRefreshing] = useState(false);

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

  const monthTransactions = useMemo(
    () => filterByMonth(transactions, month),
    [transactions, month]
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

  const totals = useMemo(() => summarize(monthTransactions), [monthTransactions]);

  function handleSaved(transaction) {
    setTransactions((current) =>
      editing
        ? current.map((item) => (item.id === transaction.id ? transaction : item))
        : [transaction, ...current]
    );
    setEditing(null);
    setShowForm(false);
    setMessage(editing ? "Movimentação atualizada!" : "Movimentação adicionada!");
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
    setMessage("Movimentação excluída.");
    router.refresh();
  }

  function openEdit(transaction) {
    setEditing(transaction);
    setShowForm(true);
    setMessage("");
  }

  function closeForm() {
    setEditing(null);
    setShowForm(false);
  }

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

      setTransactions(data.transactions);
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
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setShowForm(true);
              }}
              className="btn-primary"
            >
              <Plus className="h-4 w-4" />
              Nova movimentação
            </button>
          }
        />

        <div className="card mb-6 flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <Form action="/movimentacoes" className="flex flex-wrap items-center gap-2">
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

          <div className="flex flex-col gap-2 sm:flex-row">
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
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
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
              className="btn-secondary"
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
              />
              {refreshing ? "Atualizando..." : "Sincronizar API"}
            </button>
          </div>
        </div>

        {message && <p className="alert-success mb-5">{message}</p>}

        {showForm && (
          <section className="card mb-6 p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                {editing ? "Editar movimentação" : "Nova movimentação"}
              </h2>
              <button
                type="button"
                onClick={closeForm}
                className="text-sm text-slate-500 hover:text-slate-800"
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
          </section>
        )}

        <div className="mb-5 grid gap-3 sm:grid-cols-3">
          <div className="card px-4 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Receitas no período
            </p>
            <p className="mt-1 text-lg font-bold tabular-nums text-emerald-700">
              {formatCurrency(totals.income)}
            </p>
          </div>
          <div className="card px-4 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Despesas no período
            </p>
            <p className="mt-1 text-lg font-bold tabular-nums text-rose-700">
              {formatCurrency(totals.expenses)}
            </p>
          </div>
          <div className="card px-4 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Saldo no período
            </p>
            <p
              className={`mt-1 text-lg font-bold tabular-nums ${
                totals.balance >= 0 ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {formatCurrency(totals.balance)}
            </p>
          </div>
        </div>

        <section className="card overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
            <h2 className="text-base font-semibold text-slate-900">
              {formatMonth(month)} · {monthTransactions.length} lançamentos
            </h2>
          </div>
          <div className="px-2 py-2 sm:px-4">
            <TransactionsTable
              transactions={filtered}
              onEdit={openEdit}
              onDelete={handleDelete}
              emptyMessage={
                search
                  ? "Nenhum lançamento corresponde à busca."
                  : "Nenhuma movimentação neste mês."
              }
            />
          </div>
        </section>
      </div>
    </div>
  );
}
