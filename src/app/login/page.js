"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  LoaderCircle,
  LogIn,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { login } from "@/actions/auth";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, null);

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-slate-950 p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(16,185,129,0.3),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(14,165,233,0.2),transparent_40%)]" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
            <Wallet className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-white">MyFin</span>
        </div>
        <div className="relative max-w-md">
          <h2 className="text-4xl font-bold leading-tight text-white">
            Seu dinheiro,
            <span className="block text-emerald-400">sob controle.</span>
          </h2>
          <p className="mt-4 text-slate-300">
            Um painel simples para acompanhar receitas, despesas e saldo em tempo real.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-emerald-400" />
              Gráficos dinâmicos com Recharts
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Dados protegidos por RLS no Supabase
            </li>
          </ul>
        </div>
        <p className="relative text-xs text-slate-500">
          Projeto acadêmico · UFRN/CERES
        </p>
      </section>

      <section className="flex items-center justify-center bg-slate-50 px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="card p-7 sm:p-9">
            <div className="mb-7 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Wallet className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-slate-900">MyFin</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Entrar na sua conta
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Use seu e-mail e senha para acessar o painel.
            </p>

            <form action={formAction} className="mt-7 space-y-4">
              <div>
                <label className="label" htmlFor="email">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="seu@email.com"
                  className="input"
                />
              </div>

              <div>
                <label className="label" htmlFor="password">
                  Senha
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="input"
                />
              </div>

              {state?.error && <p className="alert-error">{state.error}</p>}

              <button type="submit" disabled={isPending} className="btn-primary w-full">
                {isPending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                {isPending ? "Entrando..." : "Entrar"}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Início
              </Link>
              <Link
                href="/cadastro"
                className="font-semibold text-emerald-700 hover:underline"
              >
                Criar conta
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
