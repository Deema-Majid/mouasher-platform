import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import Panel from './Panel';

export default function ProfileRadar({ data }) {
  return (
    <Panel title="الملف المعرفي" subtitle="كلما اتسعت المساحة كان الأداء أفضل (0–100)">
      <div className="h-80">
        <ResponsiveContainer>
          <RadarChart data={data} outerRadius="70%">
            <PolarGrid stroke="#E7DFD2" />
            <PolarAngleAxis dataKey="axis" tick={{ fill: '#1F2A44', fontSize: 13, fontFamily: 'Tajawal', fontWeight: 700 }} />
            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
            <Tooltip formatter={(v) => [`${v}`, 'الدرجة']} />
            <Radar dataKey="value" stroke="#5B6CF0" fill="#5B6CF0" fillOpacity={0.22} strokeWidth={2.5} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}