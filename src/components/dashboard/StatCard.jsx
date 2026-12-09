export default function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "emerald",
  featured = false,
}) {
  const iconTones = {
    emerald: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70",
    sky: "bg-sky-50 text-sky-700 ring-1 ring-sky-200/70",
    amber: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/70",
    rose: "bg-rose-50 text-rose-700 ring-1 ring-rose-200/70",
    slate: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
  };

  const accentTones = {
    emerald: "bg-emerald-500",
    sky: "bg-sky-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    slate: "bg-slate-400",
  };

  const valueTone = featured
    ? tone === "rose"
      ? "text-rose-700"
      : "text-emerald-700"
    : "text-slate-900";

  return (
    <article
      className={`stat-card ${featured ? "stat-card-featured" : ""}`}
    >
      <span
        className={`stat-card-accent ${accentTones[tone] || accentTones.slate}`}
        aria-hidden="true"
      />
      <div className="stat-card-body">
        <div className="stat-card-content">
          <p className="stat-card-label" title={label}>
            {label}
          </p>
          <p className={`stat-card-value ${valueTone}`} title={String(value)}>
            {value}
          </p>
          {hint && (
            <p className="stat-card-hint" title={hint}>
              {hint}
            </p>
          )}
        </div>
        <div className={`stat-card-icon ${iconTones[tone] || iconTones.slate}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </article>
  );
}
