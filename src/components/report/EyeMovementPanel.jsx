import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import Panel, { StatTile } from './Panel';
import { fmt } from '@/lib/speech';

export default function VisualSpatialPanel({ session }) {
  const g = session.result.features.games;
  const j = g.jigsaw || {};
  const s = g.shapeShadow || {};

  const data = [
    { name: 'التركيب', صحيح: j.correctPlacements || 0, خطأ: j.incorrectPlacements || 0 },
    { name: 'المطابقة', صحيح: s.matches || 0, خطأ: s.mismatches || 0 },
  ];

  return (
    <Panel title="الإدراك البصري المكاني" subtitle="أداء ألعاب تركيب الصورة ومطابقة الأشكال">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatTile label="زمن تركيب الصورة" value={fmt(j.completionTimeMs ? (j.completionTimeMs / 1000) : null, 1)} unit="ث" />
        <StatTile label="قطع صحيحة" value={`${j.correctPlacements || 0}/${j.totalPieces || 0}`} />
        <StatTile label="محاولات خاطئة" value={j.incorrectPlacements || 0} />
        <StatTile label="زمن المطابقة" value={fmt(s.completionTimeMs ? (s.completionTimeMs / 1000) : null, 1)} unit="ث" />
        <StatTile label="أشكال مطابقة" value={`${s.matches || 0}/${s.rounds || 0}`} />
        <StatTile label="أخطاء المطابقة" value={s.mismatches || 0} />
      </div>
      <div className="mt-6 h-56">
        <ResponsiveContainer>
          <BarChart data={data} barGap={4}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fontFamily: 'Tajawal' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={36} />
            <Tooltip />
            <Legend wrapperStyle={{ fontFamily: 'Tajawal', fontSize: 12 }} />
            <Bar dataKey="صحيح" name="صحيح" fill="#8FD9C0" radius={[8, 8, 0, 0]} />
            <Bar dataKey="خطأ" name="خطأ" fill="#FF9A8B" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}