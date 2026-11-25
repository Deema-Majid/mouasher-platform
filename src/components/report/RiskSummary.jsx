import { motion } from 'framer-motion';
import { Puzzle, Brain, Eye, Gauge } from 'lucide-react';
import { riskStyles } from '@/lib/speech';

function RiskCard({ icon: Icon, title, index, category, dark }) {
  const s = riskStyles[category.key];
  return (
    <div className={`break-inside-avoid rounded-[1.75rem] p-6 ${dark ? 'bg-ink text-white' : 'border border-border/60 bg-white text-ink'}`}>
      <div className="flex items-center justify-between">
        <p className={`text-sm font-bold ${dark ? 'text-white/70' : 'text-muted-foreground'}`}>{title}</p>
        <Icon className={`h-5 w-5 ${dark ? 'text-sun' : 'text-iris'}`} />
      </div>
      <p className="mt-4 font-display text-5xl font-bold">{index}<span className="text-2xl opacity-60">%</span></p>
      <div className={`mt-4 h-2 overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-cream'}`}>
        <motion.div className={`h-full rounded-full ${s.bar}`} initial={{ width: 0 }} animate={{ width: `${index}%` }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />
      </div>
      <span className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-bold ${s.badge}`}>{category.label}</span>
    </div>
  );
}

export default function RiskSummary({ result }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <RiskCard icon={Gauge} title="المؤشر المركّب" index={result.composite.index} category={result.composite.category} dark />
      <RiskCard icon={Puzzle} title="الإدراك البصري المكاني" index={result.visualSpatial.index} category={result.visualSpatial.category} />
      <RiskCard icon={Brain} title="الذاكرة العاملة" index={result.workingMemory.index} category={result.workingMemory.category} />
      <RiskCard icon={Eye} title="الانتباه البصري" index={result.attention.index} category={result.attention.category} />
    </div>
  );
}