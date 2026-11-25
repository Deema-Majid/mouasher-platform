import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Trophy, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Celebration({ title, text, cta, onNext }) {
  useEffect(() => {
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.6 }, colors: ['#FFD36E', '#8FD9C0', '#FF9A8B', '#9CC9FF', '#C3B5FF'] });
  }, []);

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[60vh] flex-col items-center justify-center rounded-[2rem] bg-white/80 p-8 text-center shadow-[0_20px_60px_-30px_rgba(31,42,68,0.25)]">
      <motion.div animate={{ rotate: [0, -8, 8, 0], y: [0, -8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="grid h-28 w-28 place-items-center rounded-[2rem] bg-sun">
        <Trophy className="h-14 w-14 text-ink" />
      </motion.div>
      <h2 className="mt-8 font-display text-4xl font-bold text-ink">{title}</h2>
      <p className="mt-3 max-w-md text-lg text-muted-foreground">{text}</p>
      <Button onClick={onNext} className="mt-8 h-14 rounded-2xl px-8 text-lg">{cta} <ArrowLeft className="mr-2 h-5 w-5" /></Button>
    </motion.div>
  );
}