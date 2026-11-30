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
  const { user, profile, transactions } = await getPrivateData({ month: null });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar
        activePath="/movimentacoes"
        userName={profile?.name}
        userEmail={user.email}
      />
      <TransactionsManager initialTransactions={transactions} month={month} />
    </div>
  );
}
