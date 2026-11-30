export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-6">
      <div className="card w-full max-w-sm p-8 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600" />
        <p className="mt-4 text-sm font-medium text-slate-600">
          Carregando suas informações...
        </p>
      </div>
    </div>
  );
}
