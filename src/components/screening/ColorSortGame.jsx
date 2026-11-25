import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { playSuccess } from '@/lib/sound';
import { g } from '@/lib/arabicGender';

const PER_COLOR = 3;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ColorSortGame({ theme, onComplete }) {
  const [phase, setPhase] = useState('intro');
  const [items, setItems] = useState([]);
  const [sorted, setSorted] = useState(0);
  const [misplaced, setMisplaced] = useState(0);
  const startRef = useRef(0);

  const colors = theme.colors;

  const start = () => {
    const allItems = [];
    colors.forEach((color, ci) => {
      for (let i = 0; i < PER_COLOR; i++) {
        allItems.push({ id: `${ci}-${i}`, colorKey: ci, hex: color.hex, emoji: color.emoji });
      }
    });
    setItems(shuffle(allItems));
    setSorted(0);
    setMisplaced(0);
    startRef.current = Date.now();
    setPhase('play');
  };

  const handleDrop = (dropId, itemId) => {
    if (!dropId) return false;
    const item = items.find((it) => it.id === itemId);
    if (!item) return false;
    if (parseInt(dropId, 10) === item.colorKey) {
      setItems((prev) => prev.filter((it) => it.id !== itemId));
      setSorted((n) => n + 1);
      playSuccess();
      return true;
    }
    setMisplaced((n) => n + 1);
    return false;
  };

  useEffect(() => {
    if (phase === 'play' && items.length === 0 && sorted > 0) {
      const t = setTimeout(() => {
        onComplete({
          sorted,
          misplaced,
          completionTimeMs: Date.now() - startRef.current,
          totalItems: colors.length * PER_COLOR,
        });
      }, 700);
      return () => clearTimeout(t);
    }
  }, [items, sorted, phase, misplaced, onComplete, colors.length]);

  if (phase === 'intro') {
    return (
      <GameShell
        gameNumber={4}
        title="تصنيف الألوان"
        description={g(theme.key, 'اسحب كل كرة إلى السلة التي تطابق لونها!', 'اسحبي كل كرة إلى السلة التي تطابق لونها!')}
        icon={theme.icons.color}
        theme={theme}
        onStart={start}
      />
    );
  }

  return (
    <GameShell gameNumber={4} title="تصنيف الألوان" icon={theme.icons.color} theme={theme}>
      <div className="mb-4 flex items-center justify-between text-sm font-bold text-ink">
        <span>المتبقي: {items.length}</span>
        <span>مُصنّف: {sorted} · أخطاء: {misplaced}</span>
      </div>

      <div className="mb-6 flex min-h-[14rem] flex-wrap items-center justify-center gap-3 rounded-2xl bg-cream/40 p-4">
        {items.length === 0 ? (
          <p className="font-display text-xl text-emerald-500">{g(theme.key, 'أحسنتَ! صنّفتَ كل الكرات! 🎉', 'أحسنتِ! صنّفتِ كل الكرات! 🎉')}</p>
        ) : (
          items.map((item) => <DraggableBall key={item.id} item={item} onDrop={handleDrop} />)
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {colors.map((color, ci) => (
          <div
            key={ci}
            data-drop-id={ci}
            className="flex flex-col items-center gap-1 rounded-2xl border-2 border-dashed border-border p-3 transition-all hover:border-iris/40"
            style={{ backgroundColor: color.hex + '15' }}
          >
            <div className="grid h-10 w-10 place-items-center rounded-full text-xl sm:h-12 sm:w-12 sm:text-2xl" style={{ backgroundColor: color.hex }}>
              🧺
            </div>
            <p className="text-xs font-bold" style={{ color: color.hex }}>{color.name}</p>
          </div>
        ))}
      </div>
    </GameShell>
  );
}

function DraggableBall({ item, onDrop }) {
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
    const ok = onDrop?.(dropId, item.id);
    if (!ok) setPos({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className="grid h-14 w-14 cursor-grab select-none place-items-center rounded-full text-2xl shadow-md active:cursor-grabbing sm:h-16 sm:w-16 sm:text-3xl"
      style={{
        backgroundColor: item.hex,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: dragging ? 'none' : 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
        touchAction: 'none',
        zIndex: dragging ? 50 : 'auto',
        willChange: dragging ? 'transform' : 'auto',
      }}
    >
      {item.emoji}
    </motion.div>
  );
}