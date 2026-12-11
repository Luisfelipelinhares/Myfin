"use client";

import dynamic from "next/dynamic";

function ChartSkeleton() {
  return <div className="skeleton h-64 w-full" aria-hidden="true" />;
}

export const DynamicIncomeExpenseChart = dynamic(
  () => import("@/components/charts/IncomeExpenseChart"),
  { ssr: false, loading: () => <ChartSkeleton /> }
);

export const DynamicCategoryChart = dynamic(
  () => import("@/components/charts/CategoryChart"),
  { ssr: false, loading: () => <ChartSkeleton /> }
);
