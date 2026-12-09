"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from "@/lib/finance";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/actions/categories";
import CategoryIcon from "@/components/categories/CategoryIcon";

export default function CategoryManager({
  initialCategories = [],
  defaultType = "expense",
  onCategoriesChange,
  onSelectCreated,
}) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [type, setType] = useState(defaultType);
  const [icon, setIcon] = useState("Tag");
  const [color, setColor] = useState(CATEGORY_COLORS[0]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  function resetForm() {
    setEditingId(null);
    setName("");
    setType(defaultType);
    setIcon("Tag");
    setColor(CATEGORY_COLORS[0]);
  }

  function startEdit(category) {
    setEditingId(category.id);
    setName(category.name);
    setType(category.type);
    setIcon(category.icon || "Tag");
    setColor(category.color || CATEGORY_COLORS[0]);
    setError("");
    setFeedback("");
  }

  function syncCategories(nextList) {
    setCategories(nextList);
    onCategoriesChange?.(nextList);
    router.refresh();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");
    setFeedback("");

    const payload = { id: editingId, name, type, icon, color };
    const result = editingId
      ? await updateCategory(payload)
      : await createCategory(payload);

    setPending(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    const nextList = editingId
      ? categories.map((item) =>
          item.id === result.data.id ? result.data : item
        )
      : [...categories, result.data].sort((a, b) =>
          a.name.localeCompare(b.name)
        );

    syncCategories(nextList);
    setFeedback(
      editingId
        ? `Categoria "${result.data.name}" atualizada!`
        : `Categoria "${result.data.name}" criada!`
    );

    if (!editingId) {
      onSelectCreated?.(result.data);
    }

    resetForm();
  }

  async function handleDelete(category) {
    setError("");
    setFeedback("");

    const firstAttempt = await deleteCategory({
      id: category.id,
      moveToUncategorized: false,
    });

    if (!firstAttempt.ok && firstAttempt.needsConfirmation) {
      const confirmed = window.confirm(
        `${firstAttempt.error}\n\nClique em OK para mover as movimentações para "Sem categoria" e excluir.`
      );
      if (!confirmed) return;

      const secondAttempt = await deleteCategory({
        id: category.id,
        moveToUncategorized: true,
      });

      if (!secondAttempt.ok) {
        setError(secondAttempt.error);
        return;
      }

      const nextList = categories.filter((item) => item.id !== category.id);
      syncCategories(nextList);
      setFeedback(
        `Categoria "${category.name}" excluída. ${secondAttempt.movedCount} movimentação(ões) movida(s) para "Sem categoria".`
      );
      if (editingId === category.id) resetForm();
      return;
    }

    if (!firstAttempt.ok) {
      setError(firstAttempt.error);
      return;
    }

    if (!window.confirm(`Excluir a categoria "${category.name}"?`)) return;

    const nextList = categories.filter((item) => item.id !== category.id);
    syncCategories(nextList);
    setFeedback(`Categoria "${category.name}" excluída.`);
    if (editingId === category.id) resetForm();
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="cat-name">
              Nome da categoria
            </label>
            <input
              id="cat-name"
              type="text"
              required
              maxLength={40}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex.: Pets, Viagens, Dividendos..."
              className="input"
            />
          </div>

          <div>
            <label className="label" htmlFor="cat-type">
              Tipo
            </label>
            <select
              id="cat-type"
              value={type}
              disabled={Boolean(editingId)}
              onChange={(event) => setType(event.target.value)}
              className="input disabled:bg-slate-100"
            >
              <option value="expense">Despesa</option>
              <option value="income">Receita</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <span className="label">Ícone</span>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_ICONS.map((iconName) => (
                <button
                  key={iconName}
                  type="button"
                  onClick={() => setIcon(iconName)}
                  title={iconName}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                    icon === iconName
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <CategoryIcon name={iconName} className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="label">Cor</span>
            <div className="flex flex-wrap gap-2 pt-1">
              {CATEGORY_COLORS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setColor(hex)}
                  aria-label={`Selecionar cor ${hex}`}
                  className={`h-7 w-7 rounded-full border-2 transition ${
                    color === hex
                      ? "scale-110 border-slate-900"
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {feedback && (
          <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            {feedback}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <button type="submit" disabled={pending} className="btn-primary">
            {pending ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : editingId ? (
              <Save className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {pending
              ? "Salvando..."
              : editingId
              ? "Salvar categoria"
              : "Adicionar categoria"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="btn-secondary">
              <X className="h-4 w-4" />
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      <div>
        <h3 className="mb-2.5 text-sm font-semibold text-slate-900">
          Suas categorias personalizadas ({categories.length})
        </h3>
        {categories.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 px-4 py-5 text-center text-sm text-slate-500">
            Você ainda não criou categorias personalizadas. Use o formulário acima
            para adicionar.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {categories.map((category) => (
              <li
                key={category.id}
                className="flex items-center justify-between gap-3 px-4 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: category.color || "#059669" }}
                  >
                    <CategoryIcon name={category.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {category.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {category.type === "income" ? "Receita" : "Despesa"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(category)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    title="Editar categoria"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(category)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                    title="Excluir categoria"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
        <p className="font-medium text-slate-700">Categorias padrão do sistema:</p>
        <p className="mt-1">
          <strong>Despesas:</strong> {EXPENSE_CATEGORIES.join(", ")}
        </p>
        <p className="mt-0.5">
          <strong>Receitas:</strong> {INCOME_CATEGORIES.join(", ")}
        </p>
      </div>
    </div>
  );
}
