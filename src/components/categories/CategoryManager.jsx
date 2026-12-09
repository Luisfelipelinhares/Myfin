"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  LoaderCircle,
  Pencil,
  Plus,
  Save,
  Tags,
  Trash2,
  X,
} from "lucide-react";
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  categorySwatchClass,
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
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-5"
      >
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
              className="input"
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
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    icon === iconName
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700 shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  <CategoryIcon name={iconName} className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="label">Cor</span>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {CATEGORY_COLORS.map((hex) => {
                const isSelected = color.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setColor(hex)}
                    aria-label={`Selecionar cor ${hex}`}
                    aria-pressed={isSelected}
                    className={`color-swatch-btn ${categorySwatchClass(hex)} ${
                      isSelected ? "color-swatch-btn-selected" : ""
                    }`}
                  >
                    {isSelected && (
                      <Check className="h-4 w-4 stroke-[2.75] text-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {error && <p className="alert-error">{error}</p>}
        {feedback && <p className="alert-success">{feedback}</p>}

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
          <div className="empty-state py-8">
            <div className="empty-state-icon">
              <Tags className="h-5 w-5" />
            </div>
            <p className="text-sm font-semibold text-slate-700">
              Nenhuma categoria personalizada ainda
            </p>
            <p className="max-w-sm text-xs text-slate-500">
              Use o formulário acima para criar categorias com nome, ícone e cor
              próprios.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {categories.map((category) => (
              <li
                key={category.id}
                className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50/80"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm ${categorySwatchClass(category.color)}`}
                  >
                    <CategoryIcon name={category.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {category.name}
                    </p>
                    <span
                      className={
                        category.type === "income"
                          ? "badge-income mt-0.5"
                          : "badge-expense-variable mt-0.5"
                      }
                    >
                      {category.type === "income" ? "Receita" : "Despesa"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(category)}
                    className="icon-btn-edit"
                    title="Editar categoria"
                    aria-label={`Editar categoria ${category.name}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(category)}
                    className="icon-btn-danger"
                    title="Excluir categoria"
                    aria-label={`Excluir categoria ${category.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5 text-xs text-slate-600">
        <p className="font-semibold text-slate-700">
          Categorias padrão do sistema:
        </p>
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
