"use client";

import { CalendarX2, Repeat, Trash2, X } from "lucide-react";
import { formatCurrency, formatMonth } from "@/lib/finance";

export default function DeleteFixedModal({
  transaction,
  month,
  pending = false,
  onSelectMode,
  onClose,
}) {
  if (!transaction) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Excluir lançamento fixo"
    >
      <div className="modal-panel max-w-md">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="stat-icon-rose">
              <Repeat className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Excluir lançamento fixo
              </h2>
              <p className="text-xs text-slate-500">
                {transaction.description} · {formatCurrency(transaction.amount)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="icon-btn"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm text-slate-600">
          Este lançamento se repete mensalmente. Como você deseja proceder em{" "}
          <strong className="capitalize text-slate-900">
            {formatMonth(month)}
          </strong>
          ?
        </p>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            disabled={pending}
            onClick={() => onSelectMode("single_month")}
            className="flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-emerald-400 hover:bg-emerald-50/40 disabled:opacity-60"
          >
            <CalendarX2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Excluir apenas deste mês
              </p>
              <p className="text-xs text-slate-500">
                Remove somente de {formatMonth(month)}, mantendo os meses
                anteriores e futuros.
              </p>
            </div>
          </button>

          <button
            type="button"
            disabled={pending}
            onClick={() => onSelectMode("end_recurrence")}
            className="flex w-full items-start gap-3 rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 text-left transition hover:border-rose-300 hover:bg-rose-50 disabled:opacity-60"
          >
            <Trash2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <div>
              <p className="text-sm font-semibold text-rose-800">
                Encerrar recorrência a partir deste mês
              </p>
              <p className="text-xs text-rose-700/80">
                Preserva o histórico dos meses passados e interrompe de{" "}
                {formatMonth(month)} em diante.
              </p>
            </div>
          </button>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            disabled={pending}
            onClick={onClose}
            className="btn-secondary"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
