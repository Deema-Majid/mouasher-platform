import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { playCorrect, playSuccess } from '@/lib/sound';
import { g } from '@/lib/arabicGender';

const GRID = 3;
const MAX_LEVEL = 8;
const MAX_FAILS = 2;
const SHOW_MS = 600;
const GAP_MS = 250;

export default function MemoryGame({ theme, onComplete }) {
  const [phase, setPhase] = useState('intro');
  const [level, setLevel] = useState(2);
  const [sequence, setSequence] = useState([]);
  const [userIndex, setUserIndex] = useState(0);
  const [activeBtn, setActiveBtn] = useState(null);
  const [correctSeq, setCorrectSeq] = useState(0);
  const [failedSeq, setFailedSeq] = useState(0);
  const [maxLevel, setMaxLevel] = useState(0);
  const doneRef = useRef(false);
  const tapTimeouts = useRef([]);

  const emojis = theme.memoryButtons;
  const buttons = useMemo(
    () => Array.from({ length: GRID * GRID }, (_, i) => ({ id: i, emoji: emojis[i % emojis.length] })),
    [emojis]
  );

  const genSequence = useCallback((len) => {
    return Array.from({ length: len }, () => Math.floor(Math.random() * GRID * GRID));
  }, []);

  const start = () => {
    setLevel(2);
    setCorrectSeq(0);
    setFailedSeq(0);
    setMaxLevel(0);
    doneRef.current = false;
    const seq = genSequence(2);
    setSequence(seq);
    setPhase('showing');
  };

  useEffect(() => () => tapTimeouts.current.forEach(clearTimeout), []);

  // Show sequence
  useEffect(() => {
    if (phase !== 'showing') return;
    let cancelled = false;
    const timeouts = [];
    sequence.forEach((btn, i) => {
      timeouts.push(setTimeout(() => {
        if (cancelled) return;
        setActiveBtn(btn);
        timeouts.push(setTimeout(() => { if (!cancelled) setActiveBtn(null); }, SHOW_MS));
      }, i * (SHOW_MS + GAP_MS)));
    });
    timeouts.push(setTimeout(() => {
      if (cancelled) return;
      setPhase('input');
      setUserIndex(0);
    }, sequence.length * (SHOW_MS + GAP_MS) + 100));
    return () => { cancelled = true; timeouts.forEach(clearTimeout); };
  }, [phase, sequence]);

  // Handle level complete
  const handleLevelComplete = useCallback(() => {
    const newCorrect = correctSeq + 1;
    const newMax = Math.max(maxLevel, level);
    setCorrectSeq(newCorrect);
    setMaxLevel(newMax);
    if (level >= MAX_LEVEL) {
      doneRef.current = true;
      onComplete({ maxLevel: newMax, correctSequences: newCorrect, failedSequences: failedSeq, totalTrials: newCorrect + failedSeq });
      return;
    }
    const nextLevel = level + 1;
    setLevel(nextLevel);
    setSequence(genSequence(nextLevel));
    setPhase('showing');
  }, [correctSeq, failedSeq, level, maxLevel, onComplete, genSequence]);

  // Handle failure
  const handleFail = useCallback(() => {
    const newFailed = failedSeq + 1;
    setFailedSeq(newFailed);
    if (newFailed >= MAX_FAILS) {
      doneRef.current = true;
      onComplete({ maxLevel, correctSequences: correctSeq, failedSequences: newFailed, totalTrials: correctSeq + newFailed });
      return;
    }
    setSequence(genSequence(level));
    setPhase('showing');
  }, [failedSeq, level, maxLevel, correctSeq, onComplete, genSequence]);

  const handleTap = (btnId) => {
    if (phase !== 'input' || doneRef.current || userIndex >= sequence.length) return;
    if (btnId === sequence[userIndex]) {
      setActiveBtn(btnId);
      tapTimeouts.current.push(setTimeout(() => setActiveBtn(null), 200));
      const next = userIndex + 1;
      if (next === sequence.length) {
        playSuccess();
        setPhase('correct');
        tapTimeouts.current.push(setTimeout(() => handleLevelComplete(), 700));
      } else {
        playCorrect();
        setUserIndex(next);
      }
    } else {
      setPhase('wrong');
      tapTimeouts.current.push(setTimeout(() => handleFail(), 900));
    }
  };

  if (phase === 'intro') {
    return (
      <GameShell
        gameNumber={3}
        title="ذاكرة المتتاليات"
        description={g(theme.key, 'شاهد الأزرار وهي تضيء بتسلسل، ثم كرّر نفس التسلسل بالضغط عليها بنفس الترتيب!', 'شاهدي الأزرار وهي تضيء بتسلسل، ثم كرّري نفس التسلسل بالضغط عليها بنفس الترتيب!')}
        icon={theme.icons.memory}
        theme={theme}
        onStart={start}
      />
    );
  }

  return (
    <GameShell gameNumber={3} title="ذاكرة المتتاليات" icon={theme.icons.memory} theme={theme}>
      <div className="mb-4 flex items-center justify-between text-sm font-bold text-ink">
        <span>المستوى: {level}</span>
        <span>صحيح: {correctSeq} · خطأ: {failedSeq}</span>
      </div>

      <div className="mb-4 text-center">
        {phase === 'showing' && <p className="font-display text-lg text-iris">{g(theme.key, 'شاهد التسلسل... 🤩', 'شاهدي التسلسل... 🤩')}</p>}
        {phase === 'input' && <p className="font-display text-lg text-iris">{g(theme.key, 'دورك! كرّر التسلسل 👆', 'دورك! كرّري التسلسل 👆')}</p>}
        {phase === 'correct' && <motion.p initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="font-display text-lg text-emerald-500">{g(theme.key, 'أحسنتَ! 🎉', 'أحسنتِ! 🎉')}</motion.p>}
        {phase === 'wrong' && <motion.p initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="font-display text-lg text-rose-500">{g(theme.key, 'خطأ! حاول مرة أخرى 💪', 'خطأ! حاولي مرة أخرى 💪')}</motion.p>}
      </div>

      <div className="mx-auto grid max-w-xs gap-3" style={{ gridTemplateColumns: `repeat(${GRID}, 1fr)` }}>
        {buttons.map((btn) => {
          const isActive = activeBtn === btn.id;
          return (
            <motion.button
              key={btn.id}
              onPointerDown={() => handleTap(btn.id)}
              animate={isActive ? { scale: 1.12 } : { scale: 1 }}
              transition={{ duration: 0.15 }}
              className="grid aspect-square place-items-center rounded-2xl text-4xl shadow-md select-none"
              style={{
                backgroundColor: isActive ? theme.palette.primary : '#F3EDE2',
                color: isActive ? '#fff' : '#1F2A44',
                touchAction: 'manipulation',
              }}
            >
              {btn.emoji}
            </motion.button>
          );
        })}
      </div>
    </GameShell>
  );
}