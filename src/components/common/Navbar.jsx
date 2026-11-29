import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-2">
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-10 w-10 rounded-full overflow-hidden"
        >
          <Image
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt="شعار منصة التقييم المبكر"
            className="h-full w-full"
            fittingType="fill"
          />
        </motion.div>
        <span className="font-display text-lg font-bold text-ink">منصة التقييم المبكر (ADHD) </span>
      </Link>
      <div className="hidden items-center gap-2 sm:flex">
        <Link to="/sessions" className="rounded-full px-4 py-2 text-sm font-bold text-muted-foreground transition hover:text-ink">التقارير</Link>
        <Link to="/screening" className="rounded-full bg-ink px-5 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5">ابدأ تقييماً</Link>
      </div>
    </nav>);

}