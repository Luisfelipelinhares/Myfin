import Link from "next/link";
import { Wallet, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
          <Wallet className="h-7 w-7" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          MyFin
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Controle suas receitas, despesas fixas e despesas variáveis com
          clareza, gráficos dinâmicos e segurança.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
          >
            Entrar
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/cadastro"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Criar conta
          </Link>
        </div>

        <nav className="mt-10 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
          <Link href="/dashboard" className="hover:text-emerald-700">
            Dashboard
          </Link>
          <Link href="/movimentacoes" className="hover:text-emerald-700">
            Movimentações
          </Link>
          <Link href="/relatorios" className="hover:text-emerald-700">
            Relatórios
          </Link>
          <Link href="/minha-conta" className="hover:text-emerald-700">
            Minha Conta
          </Link>
        </nav>
      </div>
    </main>
  );
}
