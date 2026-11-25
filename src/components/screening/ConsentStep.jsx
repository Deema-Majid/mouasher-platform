import { useState } from 'react';
import { ShieldCheck, Stethoscope, ArrowLeft } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import StepCard from './StepCard';

const ITEMS = [
  { key: 'privacy', icon: ShieldCheck, title: 'خصوصية البيانات', text: 'أوافق على جمع بيانات الأداء أثناء الألعاب، وأعلم أنها تُحفظ على هذا الجهاز فقط ولا تُرسل إلى أي خادم.', required: true },
  { key: 'disclaimer', icon: Stethoscope, title: 'إخلاء المسؤولية', text: 'هذه الأدوات للفرز المساند ولا بديل عن التشخيص الطبي الكلينيكي.', required: true },
];

export default function ConsentStep({ onNext }) {
  const [c, setC] = useState({ privacy: false, disclaimer: false });
  const valid = ITEMS.every((i) => !i.required || c[i.key]);

  return (
    <StepCard eyebrow="الخطوة الأولى · لولي الأمر أو المعلم" title="الموافقة المستنيرة" subtitle="قبل البدء، يُرجى قراءة البنود التالية والموافقة عليها. يستغرق التقييم نحو 10 دقائق من اللعب.">
      <div className="space-y-3">
        {ITEMS.map(({ key, icon: Icon, title, text }) => (
          <label key={key} className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition-all ${c[key] ? 'border-iris/40 bg-iris/5' : 'border-border bg-cream/60 hover:bg-cream'}`}>
            <Checkbox checked={c[key]} onCheckedChange={(v) => setC({ ...c, [key]: !!v })} className="mt-1 h-5 w-5" />
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-iris" />
            <div>
              <p className="font-bold text-ink">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </label>
        ))}
      </div>
      <Button disabled={!valid} onClick={() => onNext(c)} className="mt-8 h-14 rounded-2xl px-8 text-lg">
        أوافق وأتابع <ArrowLeft className="mr-2 h-5 w-5" />
      </Button>
    </StepCard>
  );
}