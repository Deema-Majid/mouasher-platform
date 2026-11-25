import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { playSuccess } from '@/lib/sound';
import { g } from '@/lib/arabicGender';

const SHAPE_TYPES = ['circle', 'square', 'triangle', 'star', 'heart', 'hexagon'];
const SHAPE_COLORS = ['#5B6CF0', '#FF6B6B', '#FFD36E', '#5CCB8A', '#C3B5FF', '#FF9A8B'];
const ROUNDS = 2;
const PER_ROUND = 5;
const SHADOW_COLOR = '#CBC4B8';

const PATHS = {
  circle: 'M28 6 A22 22 0 1 0 28.01 50 A22 22 0 1 0 28 6 Z',
  square: 'M10 10 H46 V46 H10 Z',
  triangle: 'M28 8 L48 46 L8 46 Z',
  star: 'M28 6 L34 21 L50 22 L38 33 L42 49 L28 40 L14 49 L18 33 L6 22 L22 21 Z',
  heart: 'M28 47 C28 47 9 34 9 21 C9 14 14 10 20 10 C25 10 28 15 28 15 C28 15 31 10 36 10 C42 10 47 14 47 21 C47 34 28 47 28 47 Z',
  hexagon: 'M28 6 L46 17 L46 39 L28 50 L10 39 L10 17 Z',
};

function ShapeSVG({ type, color, size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56">
      <path d={PATHS[type]} fill={color} />
    </svg>
  );
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ShapeShadowGame({ theme, onComplete }) {
  const [phase, setPhase] = useState('intro');
  const [round, setRound] = useState(0);
  const [shadows, setShadows] = useState([]);
  const [shapes, setShapes] = useState([]);
  const [matched, setMatched] = useState({});
  const [mismatches, setMismatches] = useState(0);
  const startRef = useRef(0);

  const startRound = (r) => {
    const types = shuffle(SHAPE_TYPES).slice(0, PER_ROUND);
    setShadows(types);
    setShapes(shuffle(types.map((t, i) => ({ id: i, type: t, color: SHAPE_COLORS[i % SHAPE_COLORS.length] }))));
    setMatched({});
  };

  const start = () => {
    setRound(0);
    setMismatches(0);
    startRef.current = Date.now();
    startRound(0);
    setPhase('play');
  };

  const handleDrop = (dropId, shapeId) => {
    if (!dropId) return false;
    const shape = shapes.find((s) => s.id === parseInt(shapeId, 10));
    if (!shape) return false;
    if (shape.type === dropId) {
      setMatched((prev) => ({ ...prev, [shapeId]: dropId }));
      playSuccess();
      return true;
    }
    setMismatches((n) => n + 1);
    return false;
  };

  useEffect(() => {
    if (phase === 'play' && shapes.length > 0 && Object.keys(matched).length === shapes.length) {
      if (round + 1 < ROUNDS) {
        const t = setTimeout(() => {
          setRound(round + 1);
          startRound(round + 1);
        }, 800);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => {
          onComplete({
            matches: PER_ROUND * ROUNDS,
            mismatches,
            completionTimeMs: Date.now() - startRef.current,
            rounds: PER_ROUND * ROUNDS,
          });
        }, 800);
        return () => clearTimeout(t);
      }
    }
  }, [matched, shapes, phase, round, mismatches, onComplete]);

  if (phase === 'intro') {
    return (
      <GameShell
        gameNumber={2}
        title="مطابقة الأشكال"
        description={g(theme.key, 'اسحب كل شكل ملون إلى ظله المطابق!', 'اسحبي كل شكل ملون إلى ظله المطابق!')}
        icon={theme.icons.shape}
        theme={theme}
        onStart={start}
      />
    );
  }

  return (
    <GameShell gameNumber={2} title="مطابقة الأشكال" icon={theme.icons.shape} theme={theme}>
      <div className="mb-4 flex items-center justify-between text-sm font-bold text-ink">
        <span>الجولة {round + 1} / {ROUNDS}</span>
        <span>مكتمل: {Object.keys(matched).length} / {shapes.length}</span>
      </div>

      <p className="mb-3 text-center text-sm font-bold text-muted-foreground">{g(theme.key, 'الظلال — اسحب الشكل المطابق', 'الظلال — اسحبي الشكل المطابق')}</p>
      <div className="mb-6 flex flex-wrap justify-center gap-3">
        {shadows.map((type) => {
          const isMatched = Object.values(matched).includes(type);
          return (
            <div
              key={type}
              data-drop-id={type}
              className={`grid h-16 w-16 place-items-center rounded-2xl border-2 border-dashed transition-all sm:h-20 sm:w-20 ${isMatched ? 'border-mint bg-mint/20' : 'border-border bg-cream/50'}`}
            >
              {isMatched ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }}>
                  <ShapeSVG type={type} color={SHAPE_COLORS[SHAPE_TYPES.indexOf(type) % SHAPE_COLORS.length]} size={48} />
                </motion.div>
              ) : (
                <ShapeSVG type={type} color={SHADOW_COLOR} size={48} />
              )}
            </div>
          );
        })}
      </div>

      <p className="mb-3 text-center text-sm font-bold text-muted-foreground">{g(theme.key, 'الأشكال — اسحبها للأعلى', 'الأشكال — اسحبيها للأعلى')}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {shapes
          .filter((s) => !matched[s.id])
          .map((shape) => (
            <DraggableShape key={shape.id} shape={shape} onDrop={handleDrop} />
          ))}
      </div>
    </GameShell>
  );
}

function DraggableShape({ shape, onDrop }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const startPt = useRef(null);

  const down = (e) => {
    e.preventDefault();
    startPt.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    try { ref.current.setPointerCapture(e.pointerId); } catch {}
  };
  const move = (e) => {
    if (!startPt.current) return;
    setPos({ x: e.clientX - startPt.current.x, y: e.clientY - startPt.current.y });
  };
  const up = (e) => {
    startPt.current = null;
    setDragging(false);
    const el = ref.current;
    if (el) el.style.pointerEvents = 'none';
    const target = document.elementFromPoint(e.clientX, e.clientY);
    if (el) el.style.pointerEvents = '';
    const dz = target?.closest('[data-drop-id]');
    const dropId = dz?.dataset.dropId || null;
    const ok = onDrop?.(dropId, String(shape.id));
    if (!ok) setPos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className="grid h-16 w-16 cursor-grab select-none place-items-center rounded-2xl bg-white shadow-md active:cursor-grabbing sm:h-20 sm:w-20"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: dragging ? 'none' : 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
        touchAction: 'none',
        zIndex: dragging ? 50 : 'auto',
        willChange: dragging ? 'transform' : 'auto',
      }}
    >
      <ShapeSVG type={shape.type} color={shape.color} size={48} />
    </div>
  );
}