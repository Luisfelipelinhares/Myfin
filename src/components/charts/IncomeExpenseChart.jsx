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
    <div className="chart-tooltip space-y-1">
      <p className="font-semibold text-slate-900">{label}</p>
      {payload.map((entry) => (
        <p
          key={entry.dataKey}
          className={`font-medium tabular-nums ${
            entry.dataKey === "income" ? "text-emerald-700" : "text-rose-700"
          }`}
        >
          {entry.name}: {formatCurrency(entry.value)}
        </p>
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
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${Math.round(value / 1000)}k`}
          />
          <Tooltip content={<BarTooltip />} />
          <Legend iconType="circle" />
          <Bar dataKey="income" name="Receitas" fill="#059669" radius={[6, 6, 0, 0]} />
          <Bar dataKey="expenses" name="Despesas" fill="#e11d48" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
