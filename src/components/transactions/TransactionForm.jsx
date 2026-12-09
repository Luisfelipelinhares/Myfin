"use client";

import { useState } from "react";
import { LoaderCircle, Plus, Save, X } from "lucide-react";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  currentMonth,
  mergeCategories,
} from "@/lib/finance";
import { createTransaction, updateTransaction } from "@/actions/transactions";
import CategoryModal from "@/components/categories/CategoryModal";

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
  const [expenseType, setExpenseType] = useState(
    initialData?.expense_type || "variable"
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
      expense_type: type === "expense" ? expenseType : null,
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
      setExpenseType("variable");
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
              Data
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
            placeholder="Ex.: Salário de outubro"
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
                className="text-sm font-medium text-slate-700"
                htmlFor={`category-${editing ? initialData.id : "new"}`}
              >
                Categoria
              </label>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline"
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
            <span className="label">Tipo de despesa</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "fixed", label: "Fixa" },
                { value: "variable", label: "Variável" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setExpenseType(option.value)}
                  className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${
                    expenseType === option.value
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              Despesas fixas são cadastradas manualmente; não há geração
              automática.
            </p>
          </div>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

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
