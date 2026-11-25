import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { playSuccess } from '@/lib/sound';
import { g } from '@/lib/arabicGender';

const GRID_COLS = 3;
const GRID_ROWS = 2;
const TOTAL = GRID_COLS * GRID_ROWS;

export default function JigsawGame({ theme, onComplete }) {
  const [phase, setPhase] = useState('intro');
  const [pieces, setPieces] = useState([]);
  const [placed, setPlaced] = useState({});
  const [incorrect, setIncorrect] = useState(0);
  const startRef = useRef(0);

  const start = () => {
    const emojis = theme.jigsawPieces;
    const shuffled = [...emojis].sort(() => Math.random() - 0.5);
    setPieces(shuffled.map((emoji, i) => ({ id: i, emoji, target: emojis.indexOf(emoji) })));
    setPlaced({});
    setIncorrect(0);
    startRef.current = Date.now();
    setPhase('play');
  };

  const handleDrop = (dropId, pieceId) => {
    const cell = dropId ? parseInt(dropId, 10) : -1;
    const piece = pieces.find((p) => p.id === parseInt(pieceId, 10));
    if (!piece) return false;
    if (cell === piece.target) {
      setPlaced((prev) => ({ ...prev, [pieceId]: cell }));
      playSuccess();
      return true;
    }
    setIncorrect((n) => n + 1);
    return false;
  };

  useEffect(() => {
    if (phase === 'play' && pieces.length > 0 && Object.keys(placed).length === pieces.length) {
      const t = setTimeout(() => {
        onComplete({
          completionTimeMs: Date.now() - startRef.current,
          totalPieces: pieces.length,
          correctPlacements: pieces.length,
          incorrectPlacements: incorrect,
        });
      }, 700);
      return () => clearTimeout(t);
    }
  }, [placed, pieces, phase, incorrect, onComplete]);

  if (phase === 'intro') {
    return (
      <GameShell
        gameNumber={1}
        title="تركيب الصورة"
        description={g(theme.key, 'اسحب القطع إلى الأماكن الصحيحة لتكوين الصورة الكاملة!', 'اسحبي القطع إلى الأماكن الصحيحة لتكوين الصورة الكاملة!')}
        icon={theme.icons.jigsaw}
        theme={theme}
        onStart={start}
      />
    );
  }

  return (
    <GameShell gameNumber={1} title="تركيب الصورة" icon={theme.icons.jigsaw} theme={theme}>
      <div className="mb-4 flex items-center justify-between text-sm font-bold text-ink">
        <span>المكتمل: {Object.keys(placed).length} / {pieces.length}</span>
        <span>محاولات خاطئة: {incorrect}</span>
      </div>

      <div className="mx-auto mb-6 grid gap-3 grid-cols-[repeat(3,4rem)] sm:grid-cols-[repeat(3,5rem)]">
        {Array.from({ length: TOTAL }).map((_, i) => {
          const placedPiece = Object.entries(placed).find(([, cell]) => cell === i);
          return (
            <div
              key={i}
              data-drop-id={i}
              className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border bg-cream/50 sm:h-20 sm:w-20"
            >
              {placedPiece ? (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className="text-4xl leading-none sm:text-5xl"
                >
                  {pieces.find((p) => p.id === parseInt(placedPiece[0], 10))?.emoji}
                </motion.span>
              ) : (
                <span className="text-4xl leading-none opacity-15 sm:text-5xl">{theme.jigsawPieces[i]}</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {pieces
          .filter((p) => placed[p.id] === undefined)
          .map((piece) => (
            <DraggablePiece key={piece.id} piece={piece} onDrop={handleDrop} />
          ))}
      </div>
    </GameShell>
  );
}

function DraggablePiece({ piece, onDrop }) {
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
    const ok = onDrop?.(dropId, String(piece.id));
    if (!ok) setPos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className="flex h-16 w-16 cursor-grab select-none items-center justify-center rounded-2xl bg-white text-4xl leading-none shadow-md active:cursor-grabbing sm:h-20 sm:w-20 sm:text-5xl"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: dragging ? 'none' : 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
        touchAction: 'none',
        zIndex: dragging ? 50 : 'auto',
        willChange: dragging ? 'transform' : 'auto',
      }}
    >
      {piece.emoji}
    </div>
  );
}