import { Lightbulb, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import Panel from './Panel';
import { getRecommendations } from '@/lib/recommendations';

const TONES = {
  high: { icon: AlertTriangle, cls: 'bg-rose-50 text-rose-600' },
  moderate: { icon: Lightbulb, cls: 'bg-amber-50 text-amber-600' },
  low: { icon: CheckCircle2, cls: 'bg-emerald-50 text-emerald-600' },
  info: { icon: Info, cls: 'bg-sky/20 text-iris' },
};

export default function Recommendations({ result }) {
  return (
    <Panel title="التوصيات العملية" subtitle="إرشادات مخصصة بناءً على نتائج الفرز">
      <div className="grid gap-3 md:grid-cols-2">
        {getRecommendations(result).map((r) => {
          const { icon: Icon, cls } = TONES[r.tone];
          return (
            <div key={r.title} className="flex gap-4 rounded-2xl bg-cream/70 p-5">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${cls}`}><Icon className="h-5 w-5" /></span>
              <div>
                <p className="font-bold text-ink">{r.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}