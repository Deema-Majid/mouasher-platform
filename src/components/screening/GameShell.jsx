import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StepCard from './StepCard';
import { g } from '@/lib/arabicGender';
import { resumeAudio } from '@/lib/sound';

export default function GameShell({ gameNumber, title, description, icon, theme, onStart, children }) {
  return (
    <div
      className="min-h-[70vh] rounded-[2rem] border border-border/70 bg-white/80 p-6 shadow-[0_20px_60px_-30px_rgba(31,42,68,0.25)] backdrop-blur sm:p-8"
      style={{ backgroundColor: theme?.palette.bg + '40' }}
    >
      <div className="mb-6 flex items-center gap-4">
        <motion.span
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-4xl shadow-sm"
        >
          {icon}
        </motion.span>
        <div>
          <p className="text-sm font-bold" style={{ color: theme?.palette.primary }}>اللعبة {gameNumber}</p>
          <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
        </div>
      </div>
      {onStart ? (
        <>
          <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{description}</p>
          <Button
            onClick={() => { resumeAudio(); onStart(); }}
            className="h-14 rounded-2xl px-10 text-lg"
            style={{ backgroundColor: theme?.palette.primary }}
          >
            {g(theme?.key, 'ابدأ اللعب!', 'ابدئي اللعب!')} <ArrowLeft className="mr-2 h-5 w-5" />
          </Button>
        </>
      ) : (
        children
      )}
    </div>
  );
}