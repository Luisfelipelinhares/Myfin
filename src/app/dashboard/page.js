import { redirect } from "next/navigation";
import { getPrivateData } from "@/lib/data";
import { currentMonth, windowStartForMonth } from "@/lib/finance";
import Navbar from "@/components/layout/Navbar";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage({ searchParams }) {
  const { month = currentMonth() } = await searchParams;
  const fromDate = windowStartForMonth(month, 5);
  const { user, profile, transactions, categories, budgets } =
    await getPrivateData({
      fromDate,
    });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="app-shell">
      <Navbar
        activePath="/dashboard"
        userName={profile?.name}
        userEmail={user.email}
      />
      <DashboardClient
        initialTransactions={transactions}
        initialCategories={categories}
        initialBudgets={budgets}
        month={month}
        userName={profile?.name || user.email}
      />
    </div>
  );
}
