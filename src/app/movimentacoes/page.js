import { redirect } from "next/navigation";
import { getPrivateData } from "@/lib/data";
import { currentMonth } from "@/lib/finance";
import Navbar from "@/components/layout/Navbar";
import TransactionsManager from "@/components/transactions/TransactionsManager";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Movimentações",
};

export default async function MovimentacoesPage({ searchParams }) {
  const { month = currentMonth() } = await searchParams;
  const { user, profile, transactions, categories } = await getPrivateData({
    month,
    includeBudgets: false,
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="app-shell">
      <Navbar
        activePath="/movimentacoes"
        userName={profile?.name}
        userEmail={user.email}
      />
      <TransactionsManager
        initialTransactions={transactions}
        initialCategories={categories}
        month={month}
      />
    </div>
  );
}
