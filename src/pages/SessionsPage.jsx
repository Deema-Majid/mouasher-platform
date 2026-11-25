import Navbar from '@/components/common/Navbar';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import SessionList from '@/components/home/SessionList';

export default function SessionsPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-cream">
      <main className="mx-auto max-w-6xl px-5 py-8">
        <Navbar />
        <section className="py-12">
          <Header title="التقارير السابقة" subtitle="استعرض جميع جلسات التقييم السابقة ونتائجها التفصيلية." />
          <div className="mt-6">
            <SessionList />
          </div>
        </section>
        <Footer />
      </main>
    </div>
  );
}