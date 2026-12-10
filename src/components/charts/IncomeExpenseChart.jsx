"use client";

import { BarChart3 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "@/lib/finance";

function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="chart-tooltip-dark space-y-1.5">
      <p className="font-display text-xs font-bold text-slate-200">{label}</p>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          className="flex items-center justify-between gap-4 tabular-nums"
        >
          <span className="flex items-center gap-1.5 text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${
                entry.dataKey === "income" ? "swatch-emerald" : "swatch-rose"
              }`}
            />
            {entry.name}
          </span>
          <strong
            className={
              entry.dataKey === "income" ? "text-emerald-300" : "text-rose-300"
            }
          >
            {formatCurrency(entry.value)}
          </strong>
        </div>
      ))}
    </div>
  );
}

export default function IncomeExpenseChart({ data = [] }) {
  if (!data.length) {
    return (
      <div className="empty-state h-64">
        <div className="empty-state-icon">
          <BarChart3 className="h-5 w-5" />
        </div>
        <p className="text-sm font-semibold text-slate-700">
          Nenhum histórico disponível
        </p>
        <p className="max-w-xs text-xs text-slate-500">
          Registre suas primeiras receitas ou despesas para comparar a evolução
          mensal.
        </p>
      </div>
    );
  }

  return (
    <div className="h-64 w-full text-xs">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          barGap={6}
          margin={{ top: 8, right: 8, bottom: 0, left: -6 }}
        >
          <defs>
            <linearGradient id="incomeBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#059669" stopOpacity={0.95} />
            </linearGradient>
            <linearGradient id="expenseBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#e11d48" stopOpacity={0.95} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="var(--chart-grid)"
            strokeOpacity={0.85}
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "var(--chart-tick)" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--chart-tick)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) =>
              value >= 1000 ? `${(value / 1000).toFixed(0)}k` : `${value}`
            }
          />
          <Tooltip
            content={<BarTooltip />}
            cursor={{ fill: "rgba(148, 163, 184, 0.08)", radius: 8 }}
          />
          <Legend iconType="circle" />
          <Bar
            dataKey="income"
            name="Receitas"
            fill="url(#incomeBarGradient)"
            radius={[8, 8, 2, 2]}
            maxBarSize={36}
          />
          <Bar
            dataKey="expenses"
            name="Despesas"
            fill="url(#expenseBarGradient)"
            radius={[8, 8, 2, 2]}
            maxBarSize={36}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
