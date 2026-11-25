import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StepCard from './StepCard';
import { g } from '@/lib/arabicGender';

export default function AvatarStep({ mascots, gender, onNext }) {
  const [selected, setSelected] = useState(null);

  return (
    <StepCard eyebrow="الخطوة الثالثة" title={g(gender, 'اختر صديقك المرافق', 'اختاري صديقتك المرافقة')} subtitle={g(gender, 'اختر الشخصية التي ستشجعك وترافقك خلال الألعاب!', 'اختاري الشخصية التي ستشجعك وترافقك خلال الألعاب!')}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {mascots.map((m) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setSelected(m)}
            className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-5 transition-all duration-300 ${
              selected?.name === m.name
                ? 'scale-105 border-iris bg-iris/10 shadow-lg'
                : 'border-border bg-cream hover:bg-secondary'
            }`}
          >
            <span className="text-5xl">{m.emoji}</span>
            <span className="font-bold text-ink">{m.name}</span>
          </button>
        ))}
      </div>
      <Button disabled={!selected} onClick={() => onNext(selected)} className="mt-9 h-14 rounded-2xl px-8 text-lg">
        متابعة <ArrowLeft className="mr-2 h-5 w-5" />
      </Button>
    </StepCard>
  );
}