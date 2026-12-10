"use client";

import {
  ArrowUpRight,
  CalendarDays,
  CircleDollarSign,
  LockKeyhole,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
import AnimatedCurrency from "@/components/ui/AnimatedCurrency";
import SpotlightCard from "@/components/ui/SpotlightCard";

const iconMap = {
  CircleDollarSign,
  ArrowUpRight,
  ReceiptText,
  TrendingUp,
  CalendarDays,
  LockKeyhole,
};

export default function StatCard({
  label,
  amount,
  value,
  hint,
  badge,
  iconName = "CircleDollarSign",
  icon: CustomIcon,
  tone = "emerald",
  featured = false,
}) {
  const Icon = CustomIcon || iconMap[iconName] || CircleDollarSign;

  const iconToneMap = {
    emerald: "stat-icon-emerald",
    sky: "stat-icon-sky",
    amber: "stat-icon-amber",
    rose: "stat-icon-rose",
    slate: "stat-icon-circle bg-slate-100 text-slate-600 ring-1 ring-slate-200",
  };

  const pillToneMap = {
    emerald: "badge-income",
    sky: "badge-info",
    amber: "badge-expense-fixed",
    rose: "badge-expense-variable",
    slate: "badge-neutral",
  };

  const hasNumericAmount = typeof amount === "number" && Number.isFinite(amount);

  if (featured) {
    const isPositive = !hasNumericAmount || amount >= 0;
    return (
      <SpotlightCard as="article" className="stat-card-hero">
        <div className="stat-card-body">
          <div className="stat-card-content">
            <p className="stat-card-label-hero" title={label}>
              {label}
            </p>
            <div className="stat-card-value-hero">
              {hasNumericAmount ? (
                <AnimatedCurrency value={amount} hero />
              ) : (
                <span className="truncate">{value}</span>
              )}
            </div>
          </div>
          <div className="stat-icon-hero">
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <div className="stat-card-footer">
          {hint && (
            <p className="stat-card-hint-hero" title={hint}>
              {hint}
            </p>
          )}
          <span
            className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              isPositive
                ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-300/25"
                : "bg-rose-400/20 text-rose-200 ring-1 ring-rose-300/30"
            }`}
          >
            {badge || (isPositive ? "Em dia" : "Negativo")}
          </span>
        </div>
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard as="article" className="stat-card">
      <div className="stat-card-body">
        <div className="stat-card-content">
          <p className="stat-card-label" title={label}>
            {label}
          </p>
          <div className="stat-card-value">
            {hasNumericAmount ? (
              <AnimatedCurrency value={amount} />
            ) : (
              <span className="truncate">{value}</span>
            )}
          </div>
        </div>
        <div className={iconToneMap[tone] || iconToneMap.slate}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {(hint || badge) && (
        <div className="stat-card-footer">
          {hint ? (
            <p className="stat-card-hint" title={hint}>
              {hint}
            </p>
          ) : (
            <span />
          )}
          {badge && (
            <span className={`shrink-0 ${pillToneMap[tone] || "badge-neutral"}`}>
              {badge}
            </span>
          )}
        </div>
      )}
    </SpotlightCard>
  );
}
