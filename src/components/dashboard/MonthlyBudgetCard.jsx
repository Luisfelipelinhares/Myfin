"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Gauge,
  LoaderCircle,
  Pencil,
  RotateCcw,
  Save,
  X,
} from "lucide-react";
import {
  formatCurrency,
  formatMonth,
  resolveBudgetForMonth,
} from "@/lib/finance";
import { deleteMonthlyBudget, saveMonthlyBudget } from "@/actions/budgets";

export default function MonthlyBudgetCard({
  budgets = [],
  month,
  totalExpenses = 0,
  onBudgetsChange,
}) {
  const router = useRouter();
  const resolved = resolveBudgetForMonth(budgets, month);

  const [editing, setEditing] = useState(false);
  const [amount, setAmount] = useState(
    resolved ? String(resolved.amount) : ""
  );
  const [isFixed, setIsFixed] = useState(
    resolved ? Boolean(resolved.isFixed && !resolved.isInherited) : false
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setAmount(resolved ? String(resolved.amount) : "");
    setIsFixed(
      resolved ? Boolean(resolved.isFixed && !resolved.isInherited) : false
    );
    setEditing(false);
    setError("");
  }, [month, resolved?.amount, resolved?.isFixed, resolved?.isInherited]);

  const limit = resolved?.amount || 0;
  const percent = limit > 0 ? Math.min((totalExpenses / limit) * 100, 100) : 0;
  const rawPercent = limit > 0 ? (totalExpenses / limit) * 100 : 0;
  const exceeded = limit > 0 && totalExpenses > limit;
  const nearLimit = limit > 0 && !exceeded && rawPercent >= 80;
  const difference = limit - totalExpenses;

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");
    setFeedback("");

    const result = await saveMonthlyBudget({ month, amount, isFixed });
    setPending(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    const updated = budgets.some((item) => item.month === month)
      ? budgets.map((item) => (item.month === month ? result.data : item))
      : [...budgets, result.data].sort((a, b) =>
          a.month.localeCompare(b.month)
        );

    onBudgetsChange?.(updated);
    setEditing(false);
    setFeedback(
      isFixed
        ? `Limite fixo de ${formatCurrency(result.data.amount)} salvo a partir de ${formatMonth(month)}.`
        : `Limite de ${formatCurrency(result.data.amount)} salvo apenas para ${formatMonth(month)}.`
    );
    router.refresh();
  }

  async function handleRemoveOverride() {
    setPending(true);
    setError("");
    setFeedback("");

    const result = await deleteMonthlyBudget({ month });
    setPending(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    const updated = budgets.filter((item) => item.month !== month);
    onBudgetsChange?.(updated);
    setEditing(false);
    setFeedback(`Regra específica de ${formatMonth(month)} removida.`);
    router.refresh();
  }

  return (
    <section className="card mt-6 p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              exceeded
                ? "bg-rose-50 text-rose-700"
                : nearLimit
                ? "bg-amber-50 text-amber-700"
                : "bg-emerald-50 text-emerald-700"
            }`}
          >
            <Gauge className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-slate-900">
                Meta mensal de gastos
              </h2>
              {resolved && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    resolved.isInherited
                      ? "bg-sky-50 text-sky-700"
                      : resolved.isFixed
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {resolved.isInherited
                    ? `Herdado de ${formatMonth(resolved.sourceMonth)}`
                    : resolved.isFixed
                    ? "Fixo a partir deste mês"
                    : "Apenas este mês"}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              {resolved
                ? `Limite para ${formatMonth(month)}: ${formatCurrency(limit)}`
                : `Defina um teto de gastos para ${formatMonth(month)} ou torne-o fixo para os próximos meses.`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditing((prev) => !prev);
            setFeedback("");
            setError("");
          }}
          className="btn-secondary self-start sm:self-auto"
        >
          {editing ? (
            <>
              <X className="h-4 w-4" />
              Fechar
            </>
          ) : (
            <>
              <Pencil className="h-4 w-4" />
              {resolved ? "Editar limite" : "Configurar limite"}
            </>
          )}
        </button>
      </div>

      {resolved && limit > 0 && (
        <div className="mt-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-slate-600">
              Gastos do mês:{" "}
              <strong className="text-slate-900">
                {formatCurrency(totalExpenses)}
              </strong>{" "}
              de {formatCurrency(limit)} ({rawPercent.toFixed(0)}%)
            </span>
            <span
              className={`inline-flex items-center gap-1 font-medium ${
                exceeded
                  ? "text-rose-700"
                  : nearLimit
                  ? "text-amber-700"
                  : "text-emerald-700"
              }`}
            >
              {exceeded ? (
                <>
                  <AlertTriangle className="h-4 w-4" />
                  Excedido em {formatCurrency(Math.abs(difference))}
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Restam {formatCurrency(difference)}
                </>
              )}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                exceeded
                  ? "bg-rose-600"
                  : nearLimit
                  ? "bg-amber-500"
                  : "bg-emerald-600"
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      )}

      {feedback && (
        <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          {feedback}
        </p>
      )}

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
        >
          <div>
            <label className="label" htmlFor="budget-amount">
              Limite de gastos para {formatMonth(month)} (R$)
            </label>
            <input
              id="budget-amount"
              type="number"
              step="0.01"
              min="0"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Ex.: 2500.00"
              className="input max-w-xs"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={isFixed}
              onChange={(event) => setIsFixed(event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span>
              <strong className="font-medium text-slate-900">
                Definir como valor fixo para os próximos meses
              </strong>
              <span className="mt-0.5 block text-xs text-slate-500">
                {isFixed
                  ? `Aplicará este valor em ${formatMonth(month)} e em todos os meses futuros que não tenham um valor customizado salvo.`
                  : `Aplicará este valor somente em ${formatMonth(month)}, sem alterar os meses anteriores ou futuros.`}
              </span>
            </span>
          </label>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" disabled={pending} className="btn-primary">
              {pending ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {pending ? "Salvando..." : "Salvar limite"}
            </button>

            {resolved && !resolved.isInherited && (
              <button
                type="button"
                disabled={pending}
                onClick={handleRemoveOverride}
                className="btn-secondary text-rose-700 hover:bg-rose-50"
              >
                <RotateCcw className="h-4 w-4" />
                Remover regra deste mês
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
