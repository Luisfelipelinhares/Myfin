"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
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
import SpotlightCard from "@/components/ui/SpotlightCard";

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
  const midLimit = limit > 0 && !exceeded && !nearLimit && rawPercent >= 55;
  const difference = limit - totalExpenses;

  const progressToneClass = exceeded
    ? "progress-budget-coral"
    : nearLimit
    ? "progress-budget-warn"
    : midLimit
    ? "progress-budget-mid"
    : "progress-budget-safe";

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
    <SpotlightCard as="section" className="card card-hover mt-5 p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div
            className={
              exceeded
                ? "stat-icon-rose"
                : nearLimit
                ? "stat-icon-amber"
                : "stat-icon-emerald"
            }
          >
            <Gauge className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-base font-bold text-slate-900">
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
                    ? "Fixo para próximos meses"
                    : "Apenas este mês"}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {resolved
                ? `Orçamento definido para ${formatMonth(month)}: ${formatCurrency(limit)}`
                : `Defina um teto de gastos para ${formatMonth(month)} e acompanhe o consumo em tempo real.`}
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
          className="btn-secondary self-start text-xs sm:self-auto"
        >
          {editing ? (
            <>
              <X className="h-3.5 w-3.5" />
              Fechar
            </>
          ) : (
            <>
              <Pencil className="h-3.5 w-3.5" />
              {resolved ? "Ajustar meta" : "Definir meta"}
            </>
          )}
        </button>
      </div>

      {resolved && limit > 0 && (
        <div className="mt-4 space-y-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-1.5 text-sm">
              <strong className="font-display text-base font-extrabold tabular-nums text-slate-900">
                {formatCurrency(totalExpenses)}
              </strong>
              <span className="text-xs text-slate-500">
                consumidos de{" "}
                <span className="font-semibold tabular-nums text-slate-700">
                  {formatCurrency(limit)}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="badge-neutral tabular-nums">
                {rawPercent.toFixed(0)}% usado
              </span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold tabular-nums ${
                  exceeded
                    ? "text-rose-600"
                    : nearLimit
                    ? "text-amber-600"
                    : "text-emerald-600"
                }`}
              >
                {exceeded ? (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5" />
                    +{formatCurrency(Math.abs(difference))} acima
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {formatCurrency(difference)} livres
                  </>
                )}
              </span>
            </div>
          </div>

          <progress
            className={`progress-bar h-3 ${progressToneClass}`}
            value={percent}
            max={100}
            aria-label="Percentual utilizado do limite mensal"
          />
        </div>
      )}

      {feedback && <p className="alert-success mt-4">{feedback}</p>}

      <AnimatePresence initial={false}>
        {editing && (
          <m.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-4 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4">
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
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}
