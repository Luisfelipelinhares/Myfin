import Navbar from "@/components/layout/Navbar";

export default function RelatoriosPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar activePath="/relatorios" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Relatórios</h1>
        <p className="mt-2 text-sm text-slate-600">
          Os gráficos detalhados e relatórios financeiros serão adicionados na
          Etapa 5.
        </p>
      </main>
    </div>
  );
}
