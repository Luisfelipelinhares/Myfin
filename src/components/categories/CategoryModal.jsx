"use client";

import { X } from "lucide-react";
import CategoryManager from "@/components/categories/CategoryManager";

export default function CategoryModal({
  open,
  onClose,
  categories = [],
  defaultType = "expense",
  onCategoriesChange,
  onSelectCreated,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Gerenciar categorias"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Gerenciar categorias
            </h2>
            <p className="text-xs text-slate-500">
              Crie, edite ou exclua suas categorias personalizadas.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Fechar modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <CategoryManager
          initialCategories={categories}
          defaultType={defaultType}
          onCategoriesChange={onCategoriesChange}
          onSelectCreated={(created) => {
            onSelectCreated?.(created);
            onClose();
          }}
        />
      </div>
    </div>
  );
}
