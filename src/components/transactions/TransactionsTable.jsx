"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Pencil,
  Trash2,
  ReceiptText,
} from "lucide-react";
import {
  formatCurrency,
  formatDate,
  transactionTypeLabel,
} from "@/lib/finance";

export default function TransactionsTable({
  transactions = [],
  onEdit,
  onDelete,
  emptyMessage = "Nenhuma movimentação encontrada.",
}) {
  if (!transactions.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-slate-50 px-4 py-12 text-center">
        <ReceiptText className="h-6 w-6 text-slate-400" />
        <p className="text-sm text-slate-500">{emptyMessage}</p>
      </div>
    );
  }

  const showActions = Boolean(onEdit || onDelete);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            <th className="px-3 py-3 font-semibold">Descrição</th>
            <th className="px-3 py-3 font-semibold">Tipo</th>
            <th className="px-3 py-3 font-semibold">Categoria</th>
            <th className="px-3 py-3 font-semibold">Data</th>
            <th className="px-3 py-3 text-right font-semibold">Valor</th>
            {showActions && (
              <th className="px-3 py-3 text-right font-semibold">Ações</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "income";

            return (
              <tr key={transaction.id} className="transition hover:bg-slate-50">
                <td className="px-3 py-3 font-medium text-slate-900">
                  {transaction.description}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                      isIncome
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {isIncome ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {transactionTypeLabel(transaction)}
                  </span>
                </td>
                <td className="px-3 py-3 text-slate-600">
                  {transaction.category}
                </td>
                <td className="px-3 py-3 text-slate-600">
                  {formatDate(transaction.date)}
                </td>
                <td
                  className={`px-3 py-3 text-right font-semibold tabular-nums ${
                    isIncome ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {isIncome ? "+" : "−"} {formatCurrency(transaction.amount)}
                </td>
                {showActions && (
                  <td className="px-3 py-3">
                    <div className="flex justify-end gap-1">
                      {onEdit && (
                        <button
                          type="button"
                          onClick={() => onEdit(transaction)}
                          aria-label={`Editar ${transaction.description}`}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(transaction)}
                          aria-label={`Excluir ${transaction.description}`}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
