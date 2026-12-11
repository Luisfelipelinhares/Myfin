export default function MovimentacoesLoading() {
  return (
    <div className="app-shell lg:pl-64">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-2 border-b border-slate-200/80 pb-5">
          <div className="skeleton h-3.5 w-28" />
          <div className="skeleton h-8 w-52" />
          <div className="skeleton h-4 w-80 max-w-full" />
        </div>
        <div className="skeleton h-16 w-full" />
        <div className="grid gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="skeleton h-20" />
          ))}
        </div>
        <div className="skeleton h-96 w-full" />
      </div>
    </div>
  );
}
