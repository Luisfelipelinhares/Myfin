import Link from "next/link";

export default function RelatoriosPage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold text-slate-900">Relatórios</h1>
      <p className="mt-2 text-sm text-slate-600">
        Estrutura inicial da página de relatórios e gráficos financeiros.
      </p>
      <Link href="/" className="mt-4 inline-block text-sm text-emerald-700 hover:underline">
        Voltar ao início
      </Link>
    </main>
  );
}
