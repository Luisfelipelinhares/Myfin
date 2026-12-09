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

  const progressToneClass = exceeded
    ? "progress-rose"
    : nearLimit
    ? "progress-amber"
    : "progress-emerald";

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
        <div className="flex items-center gap-3.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${
              exceeded
                ? "bg-rose-50 text-rose-700 ring-rose-200/80"
                : nearLimit
                ? "bg-amber-50 text-amber-700 ring-amber-200/80"
                : "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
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
                  className={
                    resolved.isInherited
                      ? "badge-info"
                      : resolved.isFixed
                      ? "badge-income"
                      : "badge-neutral"
                  }
                >
                  {resolved.isInherited
                    ? `Herdado de ${formatMonth(resolved.sourceMonth)}`
                    : resolved.isFixed
                    ? "Fixo a partir deste mês"
                    : "Apenas este mês"}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {resolved
                ? `Teto planejado para ${formatMonth(month)}: ${formatCurrency(limit)}`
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
        <div className="mt-5 space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-slate-600">
              Utilizado:{" "}
              <strong className="font-bold tabular-nums text-slate-900">
                {formatCurrency(totalExpenses)}
              </strong>{" "}
              de{" "}
              <span className="font-medium tabular-nums text-slate-700">
                {formatCurrency(limit)}
              </span>{" "}
              <span className="text-xs font-semibold text-slate-500">
                ({rawPercent.toFixed(0)}%)
              </span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums ${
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
                  Disponível: {formatCurrency(difference)}
                </>
              )}
            </span>
          </div>
          <progress
            className={`progress-bar ${progressToneClass}`}
            value={percent}
            max={100}
            aria-label="Percentual utilizado do limite mensal"
          />
        </div>
      )}

      {feedback && <p className="alert-success mt-4">{feedback}</p>}

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4"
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
              <strong className="font-semibold text-slate-900">
                Definir como valor fixo para os próximos meses
              </strong>
              <span className="mt-0.5 block text-xs text-slate-500">
                {isFixed
                  ? `Aplicará este valor em ${formatMonth(month)} e em todos os meses futuros que não tenham um valor customizado salvo.`
                  : `Aplicará este valor somente em ${formatMonth(month)}, sem alterar os meses anteriores ou futuros.`}
              </span>
            </span>
          </label>

          {error && <p className="alert-error">{error}</p>}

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
                className="btn-danger"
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
