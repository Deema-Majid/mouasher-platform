import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { Image } from '@/components/ui/image';
import SoundToggle from './SoundToggle';

const STEPS = ['الموافقة', 'الملف', 'الألعاب', 'النتيجة'];

export default function ScreeningHeader({ current }) {
  return (
    <header className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-5">
      <Link to="/" className="flex items-center gap-2">
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-10 w-10 rounded-full overflow-hidden"
        >
          <Image
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt="شعار مُؤَشرْ"
            className="h-full w-full"
            fittingType="fill"
          />
        </motion.div>
        <span className="hidden font-display text-lg font-bold text-ink sm:block">منصة التقييم المبكر (ADHD)</span>
      </Link>
      <ol className="flex items-center gap-1.5 sm:gap-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-1.5">
            <span
              className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition-all duration-500 ${
                i < current ? 'bg-mint text-ink' : i === current ? 'bg-ink text-white' : 'bg-white text-muted-foreground'
              }`}
            >
              {i < current ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </span>
            <span className={`hidden text-sm md:block ${i === current ? 'font-bold text-ink' : 'text-muted-foreground'}`}>{label}</span>
          </li>
        ))}
      </ol>
      <div className="flex items-center gap-2">
        <SoundToggle />
        <Link to="/" className="grid h-10 w-10 place-items-center rounded-full bg-white text-muted-foreground transition hover:text-ink">
          <X className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}