import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StepCard from './StepCard';
import ChoiceChips from './ChoiceChips';

const AGES = ['4', '5', '6', '7', '8', '9', '10'];
const GENDERS = [
  { value: 'boy', label: 'ولد' },
  { value: 'girl', label: 'بنت' },
];

function Field({ label, children }) {
  return (
    <div>
      <p className="mb-3 text-sm font-bold text-ink">{label}</p>
      {children}
    </div>
  );
}

export default function ProfileStep({ onNext }) {
  const [p, setP] = useState({ name: '', age: '', gender: '' });
  const set = (k) => (v) => setP({ ...p, [k]: v });
  const valid = p.name.trim() && p.age && p.gender;

  return (
    <StepCard eyebrow="الخطوة الثانية" title="ملف الطفل" subtitle="يمكنك استخدام اسم مستعار. تُستخدم هذه المعلومات لتخصيص الألعاب حسب الجنس والعمر.">
      <div className="space-y-7">
        <Field label="اسم الطفل أو اسم مستعار">
          <Input value={p.name} onChange={(e) => set('name')(e.target.value)} placeholder="مثال: نجم" className="h-14 rounded-2xl bg-cream text-lg" />
        </Field>
        <Field label="الجنس"><ChoiceChips options={GENDERS} value={p.gender} onChange={set('gender')} /></Field>
        <Field label="العمر (بالسنوات)"><ChoiceChips options={AGES} value={p.age} onChange={set('age')} /></Field>
      </div>
      <Button disabled={!valid} onClick={() => onNext({ ...p, name: p.name.trim() })} className="mt-9 h-14 rounded-2xl px-8 text-lg">
        متابعة <ArrowLeft className="mr-2 h-5 w-5" />
      </Button>
    </StepCard>
  );
}