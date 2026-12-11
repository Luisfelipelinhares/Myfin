"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import {
  formatMonthCompact,
  monthOptions,
  shiftMonth,
} from "@/lib/finance";

export default function MonthPillPicker({
  month,
  actionPath = "/dashboard",
  onMonthChange,
  loading = false,
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const prevMonth = shiftMonth(month, -1);
  const nextMonth = shiftMonth(month, 1);
  const options = [...new Set([prevMonth, month, nextMonth, ...monthOptions()])]
    .filter(Boolean)
    .sort((a, b) => b.localeCompare(a));

  const busy = isPending || loading;

  function handleSelectMonth(targetMonth) {
    if (onMonthChange) {
      onMonthChange(targetMonth);
      return;
    }

    startTransition(() => {
      router.push(`${actionPath}?month=${targetMonth}`);
    });
  }

  return (
    <div
      className={`month-pill transition-opacity ${busy ? "opacity-80" : ""}`}
      role="group"
      aria-label="Seletor de período"
    >
      <button
        type="button"
        onClick={() => handleSelectMonth(prevMonth)}
        className="month-pill-arrow"
        aria-label="Mês anterior"
        title="Mês anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="inline-flex items-center">
        {busy ? (
          <LoaderCircle className="ml-1 h-3.5 w-3.5 shrink-0 animate-spin text-emerald-600" />
        ) : (
          <CalendarDays className="ml-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
        )}
        <select
          name="month"
          value={month}
          onChange={(event) => handleSelectMonth(event.target.value)}
          aria-label="Selecionar mês e ano"
          className="month-pill-select"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {formatMonthCompact(option)}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={() => handleSelectMonth(nextMonth)}
        className="month-pill-arrow"
        aria-label="Próximo mês"
        title="Próximo mês"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
