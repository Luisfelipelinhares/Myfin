import Navbar from "@/components/layout/Navbar";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar activePath="/dashboard" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">
          Autenticação concluída! Na próxima etapa implementaremos o saldo,
          totais de receitas/despesas e gráficos dinâmicos aqui.
        </p>
      </main>
    </div>
  );
}
