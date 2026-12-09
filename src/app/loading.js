export default function Loading() {
  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-6">
      <div className="card w-full max-w-sm p-8 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600" />
        <p className="mt-4 text-sm font-semibold text-slate-700">
          Carregando suas informações...
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Preparando painel financeiro
        </p>
      </div>
    </div>
  );
}
