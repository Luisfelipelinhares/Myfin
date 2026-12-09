import { redirect } from "next/navigation";
import { getPrivateData } from "@/lib/data";
import { currentMonth } from "@/lib/finance";
import Navbar from "@/components/layout/Navbar";
import ReportsClient from "@/components/charts/ReportsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Relatórios",
};

export default async function RelatoriosPage({ searchParams }) {
  const { month = currentMonth() } = await searchParams;
  const { user, profile, transactions, categories } = await getPrivateData({
    month: null,
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar
        activePath="/relatorios"
        userName={profile?.name}
        userEmail={user.email}
      />
      <ReportsClient
        initialTransactions={transactions}
        initialCategories={categories}
        month={month}
      />
    </div>
  );
}
