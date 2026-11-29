import Navbar from "@/components/layout/Navbar";

export default function MovimentacoesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar activePath="/movimentacoes" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Movimentações</h1>
        <p className="mt-2 text-sm text-slate-600">
          Na Etapa 4 implementaremos aqui o CRUD completo de receitas, despesas
          fixas e despesas variáveis.
        </p>
      </main>
    </div>
  );
}
