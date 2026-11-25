import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Printer, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getSession } from '@/lib/sessionStore';
import ShareDialog from '@/components/report/ShareDialog';
import RiskSummary from '@/components/report/RiskSummary';
import ProfileRadar from '@/components/report/ProfileRadar';
import FactorBreakdown from '@/components/report/FactorBreakdown';
import EyeMovementPanel from '@/components/report/EyeMovementPanel';
import LatencyPanel from '@/components/report/LatencyPanel';
import Recommendations from '@/components/report/Recommendations';

export default function ReportPage() {
  const id = new URLSearchParams(window.location.search).get('id');
  const session = getSession(id);
  const [shareOpen, setShareOpen] = useState(false);
  const reportRef = useRef(null);

  if (!session)
    return (
      <div dir="rtl" className="grid min-h-screen place-items-center bg-cream p-6 text-center">
        <div>
          <p className="font-display text-2xl font-bold text-ink">لم يتم العثور على التقرير</p>
          <Link to="/" className="mt-4 inline-block text-iris underline">العودة للرئيسية</Link>
        </div>
      </div>
    );

  const { profile, result, createdAt } = session;

  return (
    <div dir="rtl" className="min-h-screen bg-cream print:bg-white">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex items-center justify-between print:hidden">
          <Link to="/" className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-ink"><ArrowRight className="h-4 w-4" /> الرئيسية</Link>
          <div className="flex gap-2">
            <Button onClick={() => setShareOpen(true)} className="rounded-2xl"><Mail className="ml-2 h-4 w-4" /> مشاركة عبر البريد</Button>
            <Button onClick={() => window.print()} className="rounded-2xl"><Printer className="ml-2 h-4 w-4" /> طباعة / حفظ PDF</Button>
          </div>
        </div>
        <div ref={reportRef}>
          <header className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-iris">تقرير الفرز المعرفي البصري</p>
              <h1 className="mt-1 font-display text-4xl font-bold text-ink sm:text-5xl">{profile.name}</h1>
              <p className="mt-2 text-muted-foreground">{profile.gender === 'girl' ? 'بنت' : 'ولد'} · العمر {profile.age} سنوات · {new Date(createdAt).toLocaleDateString('ar-EG', { dateStyle: 'long' })}</p>
            </div>
          </header>
          <div className="mt-8 space-y-5">
            <RiskSummary result={result} />
            <div className="grid gap-5 lg:grid-cols-2">
              <ProfileRadar data={result.radar} />
              <div className="space-y-5">
                <FactorBreakdown title="عوامل الإدراك البصري المكاني" factors={result.visualSpatial.factors} />
                <FactorBreakdown title="عوامل الذاكرة العاملة" factors={result.workingMemory.factors} />
                <FactorBreakdown title="عوامل الانتباه البصري" factors={result.attention.factors} />
              </div>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <EyeMovementPanel session={session} />
              <LatencyPanel session={session} />
            </div>
            <Recommendations result={result} />
            <p className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center text-sm font-bold text-amber-900">
              هذه الأدوات للفرز المساند ولا بديل عن التشخيص الطبي الكلينيكي.
            </p>
          </div>
        </div>
        <ShareDialog open={shareOpen} onOpenChange={setShareOpen} session={session} contentRef={reportRef} />
      </div>
    </div>
  );
}