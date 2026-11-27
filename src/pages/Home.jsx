import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Puzzle, Shapes, Brain, Palette, ShieldCheck } from 'lucide-react';

import SessionList from '@/components/home/SessionList';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';

const MODULES = [
  { icon: Puzzle, title: 'تركيب الصورة', text: 'لعبة سحب وإفلات لتركيب القطع وتجميع الصورة الكاملة.', tint: 'bg-sky/40' },
  { icon: Shapes, title: 'مطابقة الأشكال', text: 'سحب الأشكال الملونة إلى ظلالها المطابقة لقياس التمييز البصري.', tint: 'bg-sun/50' },
  { icon: Brain, title: 'ذاكرة المتتاليات', text: 'تذكر وتكرار تسلسل الأزرار المضيئة لقياس الذاكرة العاملة.', tint: 'bg-mint/50' },
  { icon: Palette, title: 'تصنيف الألوان', text: 'سحب الكرات إلى السلال المطابقة لقياس الانتباه والتصنيف البصري.', tint: 'bg-lilac/40' },
];

export default function Home() {
  return (
    <div dir="rtl" className="relative min-h-screen overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -top-40 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-lilac/40 blur-3xl" />
      <div className="pointer-events-none absolute right-[-8%] top-40 h-[22rem] w-[22rem] rounded-full bg-mint/40 blur-3xl" />
      <main className="relative mx-auto max-w-6xl px-5 py-8">
        <Navbar />
        <section className="grid items-center gap-10 py-14 md:grid-cols-[1.3fr_1fr] md:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-iris"><ShieldCheck className="h-4 w-4" /> للأطفال من 4 إلى 10 سنوات</p>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.15] text-ink sm:text-6xl">ألعاب ممتعة،<br />رؤى معرفية دقيقة.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">فرز مبكر لمؤشرات صعوبات التعلم باستخدام ألعاب بصرية تفاعلية وتحليل الأداء أثناء اللعب، دون الحاجة لأي قراءة أو كاميرا أو أجهزة.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/screening" className="inline-flex h-14 items-center gap-2 rounded-2xl bg-ink px-8 text-lg font-bold text-white transition hover:-translate-y-0.5 hover:shadow-xl">
                ابدأ تقييماً جديداً <ArrowLeft className="h-5 w-5" />
              </Link>
              <Link to="/project-doc" className="inline-flex h-14 items-center gap-2 rounded-2xl bg-white px-8 text-lg font-bold text-iris transition hover:-translate-y-0.5 hover:shadow-xl">
                📄 دليل المشروع (PDF)
              </Link>
            </div>
          </motion.div>
          <div className="relative mx-auto h-72 w-72 sm:h-80 sm:w-80">
            <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }} className="absolute inset-0 grid place-items-center rounded-[3rem] bg-white/70 shadow-[0_30px_80px_-40px_rgba(31,42,68,0.4)]">
              <span className="text-9xl">🧩</span>
            </motion.div>
            <motion.div animate={{ y: [0, 10, 0], rotate: [0, 6, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -bottom-6 -left-6 grid h-28 w-28 place-items-center rounded-[2rem] bg-white shadow-lg">
              <span className="text-6xl">🧠</span>
            </motion.div>
          </div>
        </section>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map(({ icon: Icon, title, text, tint }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="rounded-[1.75rem] bg-white p-6">
              <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tint}`}><Icon className="h-5 w-5 text-ink" /></span>
              <p className="mt-5 font-display text-xl font-bold text-ink">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </motion.div>
          ))}
        </section>
        <section className="py-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-ink">التقارير السابقة</h2>
            <Link to="/sessions" className="text-sm font-bold text-iris hover:underline">عرض الكل</Link>
          </div>
          <SessionList />
        </section>
        <Footer />
      </main>
    </div>
  );
}