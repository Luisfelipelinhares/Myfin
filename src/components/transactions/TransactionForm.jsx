"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LoaderCircle, Plus, Repeat, Save, X } from "lucide-react";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  currentMonth,
  mergeCategories,
} from "@/lib/finance";
import { createTransaction, updateTransaction } from "@/actions/transactions";

const CategoryModal = dynamic(
  () => import("@/components/categories/CategoryModal"),
  { ssr: false }
);

function localToday() {
  const now = new Date();
  const month = currentMonth();
  const day = String(now.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}

export default function TransactionForm({
  initialData,
  userCategories = [],
  onCategoriesChange,
  onSaved,
  onCancel,
}) {
  const editing = Boolean(initialData?.id);
  const [localCategories, setLocalCategories] = useState(userCategories);
  const [type, setType] = useState(initialData?.type || "expense");
  const [isFixed, setIsFixed] = useState(
    Boolean(
      initialData?.is_fixed ??
        (initialData?.type === "expense" &&
          initialData?.expense_type === "fixed")
    )
  );
  const [category, setCategory] = useState(
    initialData?.category ||
      (initialData?.type === "income"
        ? INCOME_CATEGORIES[0]
        : EXPENSE_CATEGORIES[0])
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const categories = mergeCategories(localCategories, type, category);
  const expenseType = type === "expense" ? (isFixed ? "fixed" : "variable") : null;

  function handleTypeChange(event) {
    const nextType = event.target.value;
    const nextList = mergeCategories(localCategories, nextType);
    setType(nextType);
    setCategory(nextList[0] || "");
  }

  function handleCategoriesUpdated(nextList) {
    setLocalCategories(nextList);
    onCategoriesChange?.(nextList);
  }

  function handleCategoryCreated(created) {
    if (created.type !== type) {
      setType(created.type);
    }
    setCategory(created.name);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const input = {
      id: initialData?.id,
      description: formData.get("description"),
      amount: formData.get("amount"),
      date: formData.get("date"),
      type,
      category: formData.get("category"),
      expense_type: expenseType,
      is_fixed: isFixed,
    };

    setPending(true);
    setError("");

    const result = editing
      ? await updateTransaction(input)
      : await createTransaction(input);

    setPending(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    onSaved?.(result.data);

    if (!editing) {
      form.reset();
      setType("expense");
      setIsFixed(false);
      const defaultExpenseList = mergeCategories(localCategories, "expense");
      setCategory(defaultExpenseList[0] || EXPENSE_CATEGORIES[0]);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              className="label"
              htmlFor={`type-${editing ? initialData.id : "new"}`}
            >
              Tipo
            </label>
            <select
              id={`type-${editing ? initialData.id : "new"}`}
              name="type"
              className="input"
              value={type}
              onChange={handleTypeChange}
            >
              <option value="expense">Despesa</option>
              <option value="income">Receita</option>
            </select>
          </div>

          <div>
            <label
              className="label"
              htmlFor={`date-${editing ? initialData.id : "new"}`}
            >
              Data {isFixed ? "(início da recorrência)" : ""}
            </label>
            <input
              id={`date-${editing ? initialData.id : "new"}`}
              name="date"
              type="date"
              required
              defaultValue={initialData?.date || localToday()}
              className="input"
            />
          </div>
        </div>

        <div>
          <label
            className="label"
            htmlFor={`description-${editing ? initialData.id : "new"}`}
          >
            Descrição
          </label>
          <input
            id={`description-${editing ? initialData.id : "new"}`}
            name="description"
            type="text"
            required
            maxLength={120}
            placeholder={
              type === "income"
                ? "Ex.: Salário mensal"
                : "Ex.: Aluguel ou Supermercado"
            }
            defaultValue={initialData?.description || ""}
            className="input"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              className="label"
              htmlFor={`amount-${editing ? initialData.id : "new"}`}
            >
              Valor (R$)
            </label>
            <input
              id={`amount-${editing ? initialData.id : "new"}`}
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              required
              placeholder="0,00"
              defaultValue={initialData?.amount ?? ""}
              className="input"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                className="text-xs font-semibold uppercase tracking-wider text-slate-500"
                htmlFor={`category-${editing ? initialData.id : "new"}`}
              >
                Categoria
              </label>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Nova categoria
              </button>
            </div>
            <select
              id={`category-${editing ? initialData.id : "new"}`}
              name="category"
              className="input"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {type === "expense" && (
          <div>
            <span className="label">Classificação da despesa</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { fixed: true, label: "Fixa" },
                { fixed: false, label: "Variável" },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setIsFixed(option.fixed)}
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                    isFixed === option.fixed
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 text-sm text-slate-700 transition hover:border-emerald-300">
          <input
            type="checkbox"
            checked={isFixed}
            onChange={(event) => setIsFixed(event.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
              <Repeat className="h-3.5 w-3.5 text-emerald-600" />
              Lançamento fixo (repetir todos os meses)
            </span>
            <span className="mt-0.5 block text-xs text-slate-500">
              {type === "income"
                ? "Ideal para salário ou rendas mensais recorrentes a partir desta data."
                : "Ideal para aluguel, internet e assinaturas que se repetem todo mês."}
            </span>
          </span>
        </label>

        {error && <p className="alert-error">{error}</p>}

        <div className="flex gap-2 pt-1">
          <button type="submit" disabled={pending} className="btn-primary flex-1">
            {pending ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {pending
              ? "Salvando..."
              : editing
              ? "Salvar alterações"
              : "Adicionar movimentação"}
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn-secondary">
              <X className="h-4 w-4" />
              Cancelar
            </button>
          )}
        </div>
      </form>

      <CategoryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        categories={localCategories}
        defaultType={type}
        onCategoriesChange={handleCategoriesUpdated}
        onSelectCreated={handleCategoryCreated}
      />
    </>
  );
}
