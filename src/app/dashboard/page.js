import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-2 text-sm text-slate-600">
        Estrutura inicial do dashboard financeiro (saldo, receitas, despesas
        fixas, despesas variáveis e gráficos).
      </p>
      <Link href="/" className="mt-4 inline-block text-sm text-emerald-700 hover:underline">
        Voltar ao início
      </Link>
    </main>
  );
}
