import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import Panel, { StatTile } from './Panel';
import { fmt } from '@/lib/speech';

export default function LatencyPanel({ session }) {
  const g = session.result.features.games;
  const m = g.memory || {};
  const c = g.colorSort || {};

  const data = [
    { name: 'الذاكرة', صحيح: m.correctSequences || 0, خطأ: m.failedSequences || 0 },
    { name: 'التصنيف', صحيح: c.sorted || 0, خطأ: c.misplaced || 0 },
  ];

  return (
    <Panel title="الذاكرة والانتباه البصري" subtitle="أداء ألعاب الذاكرة وتصنيف الألوان">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatTile label="أقصى مستوى تذكر" value={m.maxLevel || 0} />
        <StatTile label="متتاليات صحيحة" value={m.correctSequences || 0} />
        <StatTile label="متتاليات خاطئة" value={m.failedSequences || 0} />
        <StatTile label="زمن التصنيف" value={fmt(c.completionTimeMs ? (c.completionTimeMs / 1000) : null, 1)} unit="ث" />
        <StatTile label="كرات مُصنّفة" value={`${c.sorted || 0}/${c.totalItems || 0}`} />
        <StatTile label="أخطاء التصنيف" value={c.misplaced || 0} />
      </div>
      <div className="mt-6 h-56">
        <ResponsiveContainer>
          <BarChart data={data} barGap={4}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fontFamily: 'Tajawal' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={36} />
            <Tooltip />
            <Legend wrapperStyle={{ fontFamily: 'Tajawal', fontSize: 12 }} />
            <Bar dataKey="صحيح" name="صحيح" fill="#9CC9FF" radius={[8, 8, 0, 0]} />
            <Bar dataKey="خطأ" name="خطأ" fill="#FFD36E" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}