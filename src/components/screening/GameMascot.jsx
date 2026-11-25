import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GameMascot({ mascot, praise, color }) {
  const [bubble, setBubble] = useState(null);

  useEffect(() => {
    if (!praise?.length) return;
    let timer1, timer2, interval;
    const show = () => {
      setBubble(praise[Math.floor(Math.random() * praise.length)]);
      timer2 = setTimeout(() => setBubble(null), 3000);
    };
    timer1 = setTimeout(show, 2000);
    interval = setInterval(show, 9000);
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearInterval(interval); };
  }, [praise]);

  if (!mascot) return null;

  return (
    <div className="fixed bottom-5 left-5 z-40 flex items-end gap-2">
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="mb-3 rounded-2xl bg-white px-4 py-2 text-sm font-bold text-ink shadow-md"
          >
            {bubble}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="grid h-16 w-16 place-items-center rounded-full bg-white text-4xl shadow-lg"
          style={{ border: `3px solid ${color || '#5B6CF0'}` }}
        >
          {mascot.emoji}
        </motion.div>
      </motion.div>
    </div>
  );
}