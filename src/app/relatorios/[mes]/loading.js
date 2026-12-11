export default function RelatorioMesLoading() {
  return (
    <div className="app-shell lg:pl-64">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-2 border-b border-slate-200/80 pb-5">
          <div className="skeleton h-3.5 w-32" />
          <div className="skeleton h-8 w-64" />
        </div>
        <div className="stat-grid">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="skeleton h-32" />
          ))}
        </div>
        <div className="skeleton h-80 w-full" />
      </div>
    </div>
  );
}
