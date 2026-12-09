import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  LockKeyhole,
  Wallet,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Receitas e despesas",
    text: "Registre entradas, despesas fixas e variáveis com categoria e data.",
  },
  {
    icon: BarChart3,
    title: "Gráficos que atualizam na hora",
    text: "Veja receitas x despesas e os gastos por categoria sem recarregar a página.",
  },
  {
    icon: LockKeyhole,
    title: "Seus dados protegidos",
    text: "Login, login/logout, rotas privadas e RLS no Supabase por usuário.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.28),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(14,165,233,0.22),transparent_40%)]" />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              MyFin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              Entrar
            </Link>
            <Link
              href="/cadastro"
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Criar conta
            </Link>
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pb-20 sm:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
            <GraduationCap className="h-3.5 w-3.5" />
            Projeto acadêmico · Next.js + Supabase
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Suas finanças,
            <span className="block text-emerald-400">com clareza.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Controle receitas, despesas fixas e variáveis em um painel simples,
            seguro e com gráficos dinâmicos.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/cadastro" className="btn-primary bg-emerald-500 hover:bg-emerald-400">
              Começar agora
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Já tenho conta
            </Link>
          </div>
        </div>
      </div>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card flex h-full flex-col p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-semibold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
