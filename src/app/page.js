import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  GraduationCap,
  LockKeyhole,
  Wallet,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";

const features = [
  {
    icon: Wallet,
    title: "Receitas e despesas",
    text: "Registre entradas, despesas fixas e variáveis com recorrência mensal automática.",
  },
  {
    icon: BarChart3,
    title: "Gráficos que atualizam na hora",
    text: "Veja receitas x despesas e os gastos por categoria sem recarregar a página.",
  },
  {
    icon: LockKeyhole,
    title: "Seus dados protegidos",
    text: "Autenticação segura, rotas privadas e políticas RLS por usuário no Supabase.",
  },
];

export default function HomePage() {
  return (
    <main className="obsidian-surface min-h-screen">
      <div className="relative overflow-hidden">
        <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              MyFin
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              Entrar
            </Link>
            <Link href="/cadastro" className="btn-landing-cta">
              Criar conta
            </Link>
          </div>
        </header>

        <div className="relative mx-auto max-w-6xl px-6 pb-10 pt-14 sm:pb-12 sm:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            <GraduationCap className="h-3.5 w-3.5" />
            Projeto acadêmico · Next.js + Supabase
          </span>
          <h1 className="font-display mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Suas finanças,
            <span className="block text-emerald-400">com clareza.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            Controle receitas, despesas fixas e variáveis em um painel moderno,
            seguro e com gráficos dinâmicos.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/cadastro" className="btn-primary">
              Começar agora
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/50 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/40 hover:bg-slate-900 hover:text-white"
            >
              Já tenho conta
            </Link>
          </div>
        </div>
      </div>

      {/* Horizonte luminoso dividindo Hero e Cards */}
      <div className="luminous-horizon-wrap" aria-hidden="true">
        <div className="luminous-horizon-mist" />
        <div className="luminous-horizon-line" />
      </div>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <SpotlightCard
              key={title}
              as="article"
              className="obsidian-card flex h-full flex-col p-6 transition hover:-translate-y-0.5"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/25">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-base font-bold text-slate-100">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </main>
  );
}
