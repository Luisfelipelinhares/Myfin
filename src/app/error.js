"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Erro na aplicação:", error);
  }, [error]);

  return (
    <main className="app-shell flex min-h-screen items-center justify-center px-6">
      <div className="card w-full max-w-lg p-8">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h1 className="text-xl font-bold text-slate-900">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {error?.message ||
            "Ocorreu um erro inesperado. Tente novamente em instantes."}
        </p>
        <p className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-xs text-slate-500">
          Se a mensagem citar Supabase, confirme se o arquivo{" "}
          <strong>.env.local</strong> existe e se as migrations de{" "}
          <strong>supabase/migrations/</strong> foram aplicadas.
        </p>
        <button type="button" onClick={reset} className="btn-primary mt-6">
          <RotateCcw className="h-4 w-4" />
          Tentar novamente
        </button>
      </div>
    </main>
  );
}
