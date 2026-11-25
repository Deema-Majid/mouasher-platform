export default function Panel({ title, subtitle, children, className = '' }) {
  return (
    <section className={`break-inside-avoid rounded-[1.75rem] border border-border/60 bg-white p-6 sm:p-8 ${className}`}>
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function StatTile({ label, value, unit }) {
  return (
    <div className="rounded-2xl bg-cream p-4">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-ink">
        {value}
        {unit && value !== '—' && <span className="mr-1 text-sm font-medium text-muted-foreground">{unit}</span>}
      </p>
    </div>
  );
}