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
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Gerenciar categorias"
    >
      <div className="modal-panel">
        <div className="mb-5 flex items-center justify-between border-b border-slate-200/80 pb-3.5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Gerenciar categorias
            </h2>
            <p className="text-xs text-slate-500">
              Crie, edite ou exclua suas categorias personalizadas.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn"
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
