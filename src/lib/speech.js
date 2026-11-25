export const riskStyles = {
  low: { badge: 'bg-emerald-100 text-emerald-800', bar: 'bg-emerald-400' },
  moderate: { badge: 'bg-amber-100 text-amber-800', bar: 'bg-amber-400' },
  high: { badge: 'bg-rose-100 text-rose-800', bar: 'bg-rose-400' },
};

export const fmt = (v, digits = 0) => (v == null || Number.isNaN(v) ? '—' : Number(v).toFixed(digits));