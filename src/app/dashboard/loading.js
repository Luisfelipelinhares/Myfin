export default function DashboardLoading() {
  return (
    <div className="app-shell lg:pl-64">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-2 border-b border-slate-200/80 pb-5">
          <div className="skeleton h-3.5 w-24" />
          <div className="skeleton h-8 w-56" />
          <div className="skeleton h-4 w-96 max-w-full" />
        </div>
        <div className="skeleton h-16 w-full" />
        <div className="stat-grid">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="skeleton h-32" />
          ))}
        </div>
        <div className="skeleton h-28 w-full" />
        <div className="grid gap-5 xl:grid-cols-2">
          <div className="skeleton h-80" />
          <div className="skeleton h-80" />
        </div>
      </div>
    </div>
  );
}
