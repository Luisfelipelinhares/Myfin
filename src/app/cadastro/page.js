"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  LoaderCircle,
  LockKeyhole,
  UserPlus,
  Wallet,
} from "lucide-react";
import { signup } from "@/actions/auth";
import SpotlightCard from "@/components/ui/SpotlightCard";

export default function CadastroPage() {
  const [state, formAction, isPending] = useActionState(signup, null);

  return (
    <main className="obsidian-surface grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="dot-mesh-grid pointer-events-none absolute inset-0" />
        <div className="vertical-luminous-divider" aria-hidden="true" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
            <Wallet className="h-5 w-5" />
          </div>
          <span className="font-display text-lg font-bold text-white">
            MyFin
          </span>
        </div>

        <div className="relative max-w-md">
          <h2 className="font-display text-4xl font-extrabold leading-tight text-white">
            Comece hoje a organizar
            <span className="block text-emerald-400">suas finanças.</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Cadastre receitas e despesas, acompanhe o saldo e visualize
            relatórios em um só lugar.
          </p>
          <div className="mt-8 flex items-center gap-2.5 text-sm text-slate-300">
            <LockKeyhole className="h-4 w-4 text-emerald-400" />
            Cada usuário acessa somente seus próprios dados.
          </div>
        </div>

        <p className="relative text-xs text-slate-500">
          Projeto acadêmico · UFRN/CERES
        </p>
      </section>

      <section className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <SpotlightCard className="obsidian-card p-7 sm:p-9">
            <div className="mb-7 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <Wallet className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold text-white">
                MyFin
              </span>
            </div>

            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-50">
              Criar conta
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Leva menos de um minuto para começar.
            </p>

            <form action={formAction} className="mt-7 space-y-4">
              <div>
                <label className="label text-slate-400" htmlFor="name">
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Seu nome"
                  className="input border-slate-800 bg-[#0b0f19] text-slate-100 placeholder:text-slate-500"
                />
              </div>

              <div>
                <label className="label text-slate-400" htmlFor="email">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="seu@email.com"
                  className="input border-slate-800 bg-[#0b0f19] text-slate-100 placeholder:text-slate-500"
                />
              </div>

              <div>
                <label className="label text-slate-400" htmlFor="password">
                  Senha
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  minLength={6}
                  required
                  autoComplete="new-password"
                  placeholder="Mínimo de 6 caracteres"
                  className="input border-slate-800 bg-[#0b0f19] text-slate-100 placeholder:text-slate-500"
                />
              </div>

              {state?.error && <p className="alert-error">{state.error}</p>}
              {state?.success && (
                <p className="alert-success">{state.success}</p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="btn-primary w-full"
              >
                {isPending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="h-4 w-4" />
                )}
                {isPending ? "Criando..." : "Criar conta"}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-5 text-sm">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Início
              </Link>
              <Link
                href="/login"
                className="font-semibold text-emerald-400 hover:text-emerald-300 hover:underline"
              >
                Já tenho conta
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </main>
  );
}
