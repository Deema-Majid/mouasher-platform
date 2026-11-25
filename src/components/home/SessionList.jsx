import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, FileText } from 'lucide-react';
import { listSessions, deleteSession } from '@/lib/sessionStore';
import { riskStyles } from '@/lib/speech';

export default function SessionList() {
  const [sessions, setSessions] = useState(listSessions());

  const remove = (id) => {
    deleteSession(id);
    setSessions(listSessions());
  };

  if (!sessions.length)
    return <p className="rounded-3xl border border-dashed border-border bg-white/50 p-10 text-center text-muted-foreground">لا توجد تقارير بعد. ابدأ أول تقييم لتظهر النتائج هنا.</p>;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {sessions.map((s) => (
        <div key={s.id} className="group flex items-center gap-4 rounded-3xl bg-white p-5 transition hover:shadow-[0_16px_40px_-24px_rgba(31,42,68,0.35)]">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lilac/40"><FileText className="h-5 w-5 text-ink" /></span>
          <Link to={`/report?id=${s.id}`} className="min-w-0 flex-1">
            <p className="truncate font-bold text-ink">{s.profile.name} · {s.profile.age} سنوات</p>
            <p className="text-xs text-muted-foreground">{new Date(s.createdAt).toLocaleDateString('ar-EG', { dateStyle: 'medium' })}</p>
          </Link>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${riskStyles[s.result.composite.category.key].badge}`}>{s.result.composite.index}%</span>
          <button onClick={() => remove(s.id)} className="text-muted-foreground opacity-0 transition hover:text-rose-500 group-hover:opacity-100">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}