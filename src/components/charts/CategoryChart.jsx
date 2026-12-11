"use client";

import { PieChart as PieChartIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  categoryProgressClass,
  categorySwatchClass,
  formatCurrency,
} from "@/lib/finance";

function CategoryTooltip({ active, payload, total }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  const share = total > 0 ? ((item.value / total) * 100).toFixed(1) : "0.0";

  return (
    <div className="chart-tooltip-dark space-y-1">
      <p className="font-display font-bold text-white">{item.name}</p>
      <p className="font-medium tabular-nums text-emerald-300">
        {formatCurrency(item.value)}{" "}
        <span className="text-slate-400">({share}%)</span>
      </p>
    </div>
  );
}

export default function CategoryChart({ data = [] }) {
  if (!data.length) {
    return (
      <div className="empty-state h-64">
        <div className="empty-state-icon">
          <PieChartIcon className="h-5 w-5" />
        </div>
        <p className="text-sm font-semibold text-slate-700">
          Sem despesas neste período
        </p>
        <p className="max-w-xs text-xs text-slate-500">
          Cadastre despesas para visualizar a distribuição por categoria.
        </p>
      </div>
    );
  }

  const totalExpenses = data.reduce(
    (acc, item) => acc + (Number(item.value) || 0),
    0
  );

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative h-56 w-full sm:w-1/2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={84}
              paddingAngle={3}
              cornerRadius={5}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CategoryTooltip total={totalExpenses} />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Total
          </span>
          <strong className="font-display mt-0.5 max-w-[110px] truncate text-sm font-extrabold tabular-nums text-slate-900">
            {formatCurrency(totalExpenses)}
          </strong>
        </div>
      </div>

      <ul className="w-full space-y-3 sm:w-1/2">
        {data.slice(0, 5).map((item) => {
          const sharePercent =
            totalExpenses > 0 ? (item.value / totalExpenses) * 100 : 0;

          return (
            <li key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${categorySwatchClass(item.color)}`}
                  />
                  <span className="truncate font-semibold text-slate-700">
                    {item.name}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-slate-500">
                  <strong className="font-bold text-slate-900">
                    {formatCurrency(item.value)}
                  </strong>{" "}
                  ({sharePercent.toFixed(0)}%)
                </span>
              </div>
              <progress
                className={`progress-bar h-1.5 ${categoryProgressClass(item.color)}`}
                value={Math.max(4, sharePercent)}
                max={100}
                aria-label={`Proporção de ${item.name}`}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
