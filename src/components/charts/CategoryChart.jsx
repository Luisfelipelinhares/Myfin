"use client";

import { PieChart as PieChartIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { categorySwatchClass, formatCurrency } from "@/lib/finance";

function CategoryTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];

  return (
    <div className="chart-tooltip">
      <p className="font-semibold text-slate-900">{item.name}</p>
      <p className="mt-0.5 font-medium tabular-nums text-slate-600">
        {formatCurrency(item.value)}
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

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div className="h-56 w-full sm:w-1/2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CategoryTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <ul className="w-full space-y-2.5 sm:w-1/2">
        {data.slice(0, 5).map((item) => (
          <li
            key={item.name}
            className="flex items-center justify-between gap-3 rounded-xl px-2.5 py-1.5 text-sm transition hover:bg-slate-50"
          >
            <span className="flex min-w-0 items-center gap-2.5 text-slate-600">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${categorySwatchClass(item.color)}`}
              />
              <span className="truncate font-medium text-slate-700">
                {item.name}
              </span>
            </span>
            <strong className="shrink-0 font-semibold tabular-nums text-slate-900">
              {formatCurrency(item.value)}
            </strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
