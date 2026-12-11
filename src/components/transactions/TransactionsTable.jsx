"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Pencil,
  ReceiptText,
  Repeat,
  Trash2,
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
      <div className="empty-state m-3">
        <div className="empty-state-icon">
          <ReceiptText className="h-5 w-5" />
        </div>
        <p className="text-sm font-semibold text-slate-700">{emptyMessage}</p>
        <p className="max-w-sm text-xs text-slate-500">
          Use o botão &ldquo;Nova movimentação&rdquo; para registrar receitas,
          despesas fixas ou variáveis neste período.
        </p>
      </div>
    );
  }

  const showActions = Boolean(onEdit || onDelete);

  return (
    <div className="data-table-wrapper">
      <table className="data-table">
        <thead>
          <tr className="data-table-head">
            <th className="data-table-th">Descrição</th>
            <th className="data-table-th">Tipo</th>
            <th className="data-table-th">Categoria</th>
            <th className="data-table-th">Data</th>
            <th className="data-table-th text-right">Valor</th>
            {showActions && <th className="data-table-th text-right">Ações</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "income";
            const isFixed = Boolean(
              transaction.is_fixed ??
                (!isIncome && transaction.expense_type === "fixed")
            );
            const badgeClass = isIncome
              ? "badge-income"
              : isFixed
              ? "badge-expense-fixed"
              : "badge-expense-variable";

            return (
              <tr key={transaction.id} className="data-table-row">
                <td className="data-table-td font-semibold text-slate-900">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>{transaction.description}</span>
                    {isFixed && (
                      <span
                        className="badge-info text-[10px]"
                        title="Lançamento recorrente mensal"
                      >
                        <Repeat className="h-2.5 w-2.5" />
                        Fixo
                      </span>
                    )}
                  </div>
                </td>
                <td className="data-table-td">
                  <span className={badgeClass}>
                    {isIncome ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {transactionTypeLabel(transaction)}
                  </span>
                </td>
                <td className="data-table-td">
                  <span className="badge-neutral font-medium">
                    {transaction.category}
                  </span>
                </td>
                <td className="data-table-td tabular-nums text-slate-600">
                  {formatDate(transaction.date)}
                </td>
                <td
                  className={`data-table-td text-right font-bold tabular-nums ${
                    isIncome ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {isIncome ? "+" : "−"} {formatCurrency(transaction.amount)}
                </td>
                {showActions && (
                  <td className="data-table-td">
                    <div className="flex justify-end gap-1">
                      {onEdit && (
                        <button
                          type="button"
                          onClick={() => onEdit(transaction)}
                          aria-label={`Editar ${transaction.description}`}
                          title="Editar"
                          className="icon-btn-edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(transaction)}
                          aria-label={`Excluir ${transaction.description}`}
                          title="Excluir"
                          className="icon-btn-danger"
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
