import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Entrar</h1>
        <p className="mt-2 text-sm text-slate-600">
          Estrutura inicial da página de login. A autenticação com Supabase será
          implementada na próxima etapa.
        </p>
        <div className="mt-6 flex gap-4 text-sm">
          <Link href="/" className="text-emerald-700 hover:underline">
            Voltar ao início
          </Link>
          <Link href="/cadastro" className="text-slate-600 hover:underline">
            Criar conta
          </Link>
        </div>
      </div>
    </main>
  );
}
