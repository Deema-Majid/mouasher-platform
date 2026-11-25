import Panel from './Panel';

export default function FactorBreakdown({ title, factors }) {
  return (
    <Panel title={title} subtitle="مساهمة كل عامل في المؤشر (كلما ارتفع الشريط زادت الخطورة)">
      <div className="space-y-4">
        {factors.map((f) => (
          <div key={f.key}>
            <div className="flex justify-between text-sm">
              <span className="font-medium text-ink">{f.label} <span className="text-muted-foreground">· وزن {Math.round(f.weight * 100)}%</span></span>
              <span className="font-bold text-ink">{f.score == null ? 'غير متاح' : `${Math.round(f.score * 100)}%`}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream">
              <div className="h-full rounded-full bg-gradient-to-l from-coral to-sun" style={{ width: `${(f.score ?? 0) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}