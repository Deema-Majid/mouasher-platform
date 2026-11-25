import { motion } from 'framer-motion';

export default function StepCard({ eyebrow, title, subtitle, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[2rem] border border-border/70 bg-white/80 p-6 shadow-[0_20px_60px_-30px_rgba(31,42,68,0.25)] backdrop-blur sm:p-10"
    >
      {eyebrow && <p className="mb-2 text-sm font-bold text-iris">{eyebrow}</p>}
      <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </motion.section>
  );
}