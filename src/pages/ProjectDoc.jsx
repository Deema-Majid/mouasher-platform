import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Loader2, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const TECH_TABLE = [
  { name: 'JavaScript (ES6+)', type: 'لغة برمجة', use: 'اللغة الأساسية للمشروع — كتابة كل منطق الألعاب، إدارة الحالة، حساب النتائج، والتفاعل مع واجهة المستخدم.' },
  { name: 'JSX', type: 'صياغة (Syntax)', use: 'صياغة React لكتابة عناصر الواجهة داخل ملفات .jsx — تمزج HTML مع JavaScript لإنشاء المكونات.' },
  { name: 'React 18', type: 'مكتبة واجهة', use: 'إطار العمل الأساسي — بناء المكونات (Components)، إدارة الحالة بـ useState/useEffect، والـ Hooks لتغليف المنطق.' },
  { name: 'React Router DOM', type: 'تنقل (Routing)', use: 'إدارة التنقل بين الصفحات: الرئيسية (/)، التقييم (/screening)، التقرير (/report)، الجلسات (/sessions)، ودليل المشروع (/project-doc).' },
  { name: 'Context API', type: 'إدارة حالة', use: 'ScreeningContext يدير حالة الجلسة الكاملة: بيانات الطفل، نتائج الألعاب، الثيم المختار، وحفظ التقرير النهائي.' },
  { name: 'Tailwind CSS 3', type: 'إطار تصميم', use: 'تنسيق الواجهة بالكامل عبر أصناف (utility classes) — الألوان، التباعد، الحواف الدائرية، التجاوب، وثيمات الولد/البنت.' },
  { name: 'CSS Custom Properties', type: 'متغيرات CSS', use: 'تعريف ألوان الثيم (iris، mint، coral…) في index.css وتعيينها ديناميكياً حسب جنس الطفل لتغيير الألوان والشخصيات.' },
  { name: 'Framer Motion', type: 'حركات (Animation)', use: 'أنيميشن الدخول، الارتداد، الطفو للشعار والأيقونات، انتقالات الألعاب، ومؤثرات الاحتفال.' },
  { name: 'Recharts', type: 'رسوم بيانية', use: 'رسم الرادار (Radar Chart) في صفحة التقرير لعرض ست مهارات معرفية فرعية بصرياً.' },
  { name: 'Lucide React', type: 'أيقونات', use: 'أيقونات الواجهة: الأسهم، الأشكال، الدماغ، اللوحة، الدرع، زر الإغلاق، زر التحميل، وغيرها.' },
  { name: 'Web Audio API', type: 'صوت برمجي', use: 'توليد المؤثرات الصوتية (نغمات النجاح) برمجياً عبر OscillatorNode — بدون أي ملفات صوت خارجية، مع تسخين مسبق لـ iOS.' },
  { name: 'Pointer Events API', type: 'إدخال (Input)', use: 'تنفيذ السحب والإفلات في ألعاب التركيب والمطابقة والتصنيف — يعمل باللمس والماوس معاً عبر setPointerCapture.' },
  { name: 'LocalStorage', type: 'تخزين محلي', use: 'حفظ بيانات الجلسات والتقارير في متصفح المستخدم — لا تُرفع لأي خادم، مع إمكانية الحذف في أي وقت.' },
  { name: 'html2canvas', type: 'التقاط DOM', use: 'التقاط محتوى صفحة الدليل والتقرير كصورة (canvas) لتحويلها إلى PDF.' },
  { name: 'jsPDF', type: 'توليد PDF', use: 'تحويل الصورة الملتقطة إلى ملف PDF متعدد الصفحات وتنزيله للمستخدم (دليل المشروع والتقرير).' },
  { name: 'Radix UI / shadcn', type: 'مكونات واجهة', use: 'مكونات أساسية قابلة لإعادة الاستخدام: الأزرار، الحوار، الحقول، البطاقات، القوائم المنسدلة، وغيرها.' },
  { name: 'class-variance-authority', type: 'أنماط ديناميكية', use: 'تعريف أنماط الأزرار والمكونات (variant، size) مع دمجها بـ Tailwind.' },
  { name: 'clsx + tailwind-merge', type: 'دمج أصناف', use: 'دمج أصناف CSS الشرطية وإزالة التضارب بين أصناف Tailwind المتكررة.' },
  { name: 'canvas-confetti', type: 'مؤثرات بصرية', use: 'تأثير القصاصات الورقية (Confetti) في شاشة الاحتفال عند إكمال الطفل لجميع الألعاب.' },
  { name: 'date-fns', type: 'تنسيق تواريخ', use: 'تنسيق تواريخ الجلسات والتقارير بصيغة عربية مقروءة في قائمة الجلسات والتقرير.' },
  { name: 'Vite 8', type: 'أداة بناء', use: 'خادم التطوير السريع (dev) وبناء نسخة الإنتاج (build) مع تحويل JSX ودمج الوحدات.' },
  { name: 'ESLint', type: 'فحص الكود', use: 'فحص الكود لاكتشاف الأخطاء والأنماط غير الصحيحة، مع قواعد React Hooks وunused imports.' },
  { name: 'PostCSS + Autoprefixer', type: 'معالجة CSS', use: 'معالجة Tailwind وإضافة بادئات المتصفحات تلقائياً لضمان التوافق.' },
  { name: 'Google Fonts (Baloo Bhaijaan 2, Tajawal)', type: 'خطوط عربية', use: 'خطوط العناوين والنصوص — Baloo Bhaijaan 2 للعناوين و Tajawal للنصوص، مستوردة عبر @import في CSS.' },
];

export default function ProjectDoc() {
  const contentRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!contentRef.current) return;
    setDownloading(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');

      const element = contentRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFFFFF',
        windowWidth: element.scrollWidth,
        logging: false,
      });

      const margin = 10;
      const pageWidth = 210;
      const pageHeight = 297;
      const usableWidth = pageWidth - margin * 2;
      const usableHeight = pageHeight - margin * 2;
      const imgHeight = (canvas.height * usableWidth) / canvas.width;
      const pdf = new jsPDF('p', 'mm', 'a4');
      let heightLeft = imgHeight;
      let position = margin;
      const imgData = canvas.toDataURL('image/png');

      pdf.addImage(imgData, 'PNG', margin, position, usableWidth, imgHeight);
      heightLeft -= usableHeight;

      while (heightLeft > 0) {
        position = margin - (imgHeight - heightLeft);
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', margin, position, usableWidth, imgHeight);
        heightLeft -= usableHeight;
      }

      pdf.save('Moashir-Project.pdf');
    } catch (e) {
      console.error(e);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream py-8 px-4">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex justify-center">
          <Button
            onClick={handleDownload}
            disabled={downloading}
            size="lg"
            className="bg-iris text-white hover:bg-iris/90 gap-2"
          >
            {downloading ? (
              <><Loader2 className="animate-spin" /> جاري إنشاء الملف...</>
            ) : (
              <><Download /> تحميل كملف PDF</>
            )}
          </Button>
        </div>

        <div ref={contentRef} className="bg-white rounded-3xl shadow-xl overflow-hidden" dir="rtl">
          {/* Cover */}
          <div className="bg-gradient-to-br from-iris to-sky px-10 py-14 text-center text-white">
            <h1 className="font-heading text-4xl font-extrabold mb-3">🧠 مُؤَشرْ</h1>
            <p className="text-xl mb-2">منصة التقييم المبكر (ADHD)</p>
            <p className="text-sm opacity-85 mt-4 max-w-lg mx-auto">
              منصة عربية تفاعلية للكشف المبكر عن صعوبات التعلم واضطراب نقص الانتباه لدى الأطفال باستخدام الألعاب البصرية التفاعلية والقياس السلوكي المبتكر
            </p>
            <p className="text-xs opacity-75 mt-6">دليل المشروع الكامل — كل التفاصيل التقنية والوظيفية</p>
          </div>

          <div className="px-10 py-8 space-y-8">
            {/* Section 1 */}
            <Section title="١. فكرة المشروع ورسالته" icon="💡">
              <p><strong>مُؤَشرْ</strong> هو عبارة عن منصة ويب عربية تهدف إلى الكشف المبكر عن المخاطر المعرفية لدى الأطفال — بما في ذلك صعوبات التعلم واضطراب نقص الانتباه وفرط الحركة (ADHD) — قبل أن تتحوّل إلى تحديات تعليمية حقيقية.</p>
              <p>الفلسفة وراء المشروع بسيطة: بدل اختبارات طويلة معقدة تتطلب قراءة وكتابة، نحوّل التقييم إلى <strong>ألعاب بصرية تفاعلية</strong> يستمتع بها الطفل. الطفل يظن أنه يلعب، بينما نحن نقيس مهاراته المعرفية بدقة.</p>
              <p>المنصة تعمل <strong>بالكامل بالصور والألوان</strong> — لا قراءة، لا كتابة، لا إدخال صوتي، لا تتبع للعين. هذا يعني أن طفلاً لا يعرف القراءة بعد يستطيع إكمال التقييم بدون أي عائق لغوي.</p>
            </Section>

            {/* Section 2 */}
            <Section title="٢. الجمهور المستهدف" icon="👶">
              <ul>
                <li><strong>الأطفال:</strong> من 4 إلى 10 سنوات — الفئة العمرية المثلى للكشف المبكر</li>
                <li><strong>الأهل:</strong> الذين يلاحظون مؤشرات على صعوبات تعلم أو تشتت انتباه ويريدون فرزاً أولياً</li>
                <li><strong>المدرسون:</strong> للكشف المبكر داخل الصف قبل الإحالة لمختص</li>
                <li><strong>الأخصائيون النفسيون التربويون:</strong> كأداة فرز أولية قبل التقييم السريري الشامل</li>
              </ul>
              <div className="bg-amber-50 border-r-4 border-sun p-4 rounded-lg text-sm mt-3">
                <strong className="text-amber-700">ملاحظة مهمة:</strong> المنصة أداة فرز أولية (Screening Tool)، وليست أداة تشخيص سريري. النتائج تساعد على تحديد الحاجة لمتابعة مختص، ولا تُستبدل بالتقييم الإكلينيكي المعياري.
              </div>
            </Section>

            {/* Section 3 */}
            <Section title="٣. رحلة التقييم خطوة بخطوة" icon="🚀">
              <ol className="list-decimal mr-6 space-y-2">
                <li><strong>الموافقة (Consent):</strong> يوافق الأهل على إجراء التقييم بعد قراءة الإيضاحات حول طبيعته وحدوده.</li>
                <li><strong>الملف الشخصي (Profile):</strong> يُدخل الاسم (اختياري)، الجنس (ولد/بنت)، والعمر. حسب الجنس تتغير الثيمات والشخصيات.</li>
                <li><strong>اختيار المرافق (Avatar):</strong> يختار الطفل شخصية مرافقة (ماسكوت) ترافقه طوال الألعاب.</li>
                <li><strong>الألعاب الأربعة:</strong> يلعب الطفل أربع ألعاب متتالية، كل واحدة تقيس مهارة معرفية مختلفة.</li>
                <li><strong>النتيجة والاحتفال:</strong> يحسب النظام النتائج ويُنشئ تقريراً كاملاً، مع شاشة احتفال للطفل.</li>
                <li><strong>التقرير:</strong> يعرض ملف الطفل، رسم رادار لست مهارات، تفصيل المؤشرات، وتوصيات عملية.</li>
              </ol>
            </Section>

            {/* Section 4 */}
            <Section title="٤. الألعاب الأربعة وما تقيسه" icon="🎮">
              <p>كل لعبة مصممة لتكون ممتعة للطفل بينما تجمع بيانات سلوكية دقيقة: عدد الإجابات الصحيحة، الأخطاء، ووقت الإكمال.</p>

              <GameCard title="🧩 اللعبة الأولى — تركيب الصورة (Jigsaw)" skill="تقيس: الإدراك البصري المكاني">
                يظهر للطفل شبكة من 6 خلايا (3×2) تحتوي على صور شفافة باهتة. في الأسفل تظهر القطع مرتبة عشوائياً. يسحب الطفل كل قطعة لمكانها الصحيح.
                <br /><strong>ما نقيسه:</strong> دقة التركيب، عدد الأخطاء، ووقت الإكمال.
              </GameCard>

              <GameCard title="👁️ اللعبة الثانية — مطابقة الأشكال والظلال" skill="تقيس: التمييز البصري وسرعة المعالجة">
                تظهر أشكال ملونة في الأعلى، وفي الأسفل ظلالها الرمادية. يسحب الطفل كل شكل لظله المطابق. اللعبة تحتوي على جولتين.
                <br /><strong>ما نقيسه:</strong> عدد المطابقات الصحيحة، الأخطاء، وسرعة الاستجابة.
              </GameCard>

              <GameCard title="🧠 اللعبة الثالثة — ذاكرة المتتاليات" skill="تقيس: الذاكرة العاملة">
                تظهر شبكة من 9 أزرار. تضيء الأزرار بتسلسل معين، ثم على الطفل تكرار نفس التسلسل. كل جولة يزداد التسلسل طولاً.
                <br /><strong>ما نقيسه:</strong> أقصى مستوى تذكره الطفل، ودقة تكرار المتتاليات.
              </GameCard>

              <GameCard title="🎨 اللعبة الرابعة — تصنيف الألوان" skill="تقيس: الانتباه البصري والدقة الحركية">
                تظهر كرات ملونة في الأعلى وسلال ملونة في الأسفل. يسحب الطفل كل كرة للسلة المطابقة بلونها.
                <br /><strong>ما نقيسه:</strong> دقة التصنيف اللوني، عدد الأخطاء، وسرعة الإكمال.
              </GameCard>
            </Section>

            {/* Section 5 */}
            <Section title="٥. محرك الحساب — كيف نحسب النتائج" icon="⚙️">
              <p>بعد إكمال الألعاب، يعمل محرك حسابي يحلّل البيانات المجموعة ويستخرج ثلاث مؤشرات معرفية.</p>

              <h3 className="font-heading text-lg text-ink mt-4 mb-2">١. تسجيل البيانات الخام</h3>
              <p>خلال كل لعبة، نسجّل: عدد الإجابات الصحيحة، الأخطاء، وقت الإكمال بالميلي ثانية، والبيانات الخاصة بكل لعبة.</p>

              <h3 className="font-heading text-lg text-ink mt-4 mb-2">٢. حساب الدقة والمعدلات</h3>
              <p>من البيانات الخام، نحسب نسب الدقة ومعدلات الخطأ لكل لعبة. مثلاً: دقة التركيب = القطع الصحيحة ÷ إجمالي القطع.</p>

              <h3 className="font-heading text-lg text-ink mt-4 mb-2">٣. التطبيع (Normalization) حسب العمر</h3>
              <p>نطبّق دالة تطبيع تحوّل القيم الخام إلى درجة بين 0 و 1، حيث 0 = أداء ممتاز (لا خطورة) و 1 = أداء ضعيف (خطورة عالية).</p>
              <p>المعايير تختلف حسب العمر. مثلاً، الوقت المتوقع لإكمال لعبة: 90 ثانية لطفل 5 سنوات، و 45 ثانية لطفل 10 سنوات — يتدرج خطياً بينهما.</p>

              <h3 className="font-heading text-lg text-ink mt-4 mb-2">٤. المتوسطات الموزونة</h3>
              <p>لكل مؤشر معرفي، نحسب متوسطاً موزوناً من عدة عوامل، لكل عامل وزن نسبي: المؤشر = Σ(الدرجة × الوزن) ÷ Σ(الأوزان) × 100</p>
            </Section>

            {/* Section 6 */}
            <Section title="٦. المؤشرات المعرفية الثلاثة" icon="📊">
              <IndicatorBox title="١. الإدراك البصري المكاني (Visual-Spatial)">
                <li>دقة تركيب الصورة (وزن 35%)</li>
                <li>أخطاء التوضيع (وزن 20%)</li>
                <li>مطابقة الأشكال والظلال (وزن 30%)</li>
                <li>سرعة المطابقة البصرية (وزن 15%)</li>
              </IndicatorBox>

              <IndicatorBox title="٢. الذاكرة العاملة (Working Memory)">
                <li>أقصى مستوى تذكر (وزن 50%) — المتوقع: 6 مستويات جيد، 3 ضعيف</li>
                <li>دقة تكرار المتتاليات (وزن 50%)</li>
              </IndicatorBox>

              <IndicatorBox title="٣. الانتباه البصري (Visual Attention)">
                <li>دقة التصنيف اللوني (وزن 40%)</li>
                <li>سرعة التصنيف (وزن 30%)</li>
                <li>أخطاء التوضيع اللوني (وزن 30%)</li>
              </IndicatorBox>

              <h3 className="font-heading text-lg text-ink mt-4 mb-2">الدرجة الشاملة (Composite Score)</h3>
              <p>تُحسب كأعلى قيمة من المؤشرات الثلاثة: الدرجة الشاملة = max(الإدراك البصري، الذاكرة العاملة، الانتباه). أي ارتفاع في مؤشر واحد كافٍ للإشارة لخطورة.</p>

              <h3 className="font-heading text-lg text-ink mt-4 mb-2">رسم الرادار (Radar Chart)</h3>
              <p>يُعرض رسم رادار لست مهارات فرعية: الإدراك البصري المكاني، الذاكرة العاملة، الانتباه البصري، سرعة المعالجة، التصنيف والتمييز، الدقة الحركية.</p>
            </Section>

            {/* Section 7 */}
            <Section title="٧. نظام التصنيف والدرجات" icon="🚦">
              <div className="flex gap-3 flex-wrap">
                <div className="flex-1 min-w-[180px] bg-green-50 text-green-700 font-bold text-center py-4 px-5 rounded-xl">🟢 أقل من 35<br /><span className="text-sm font-normal">منخفض الخطورة</span></div>
                <div className="flex-1 min-w-[180px] bg-amber-50 text-amber-700 font-bold text-center py-4 px-5 rounded-xl">🟡 35 إلى 59<br /><span className="text-sm font-normal">متوسط — يحتاج متابعة</span></div>
                <div className="flex-1 min-w-[180px] bg-red-50 text-red-700 font-bold text-center py-4 px-5 rounded-xl">🔴 60 فأكثر<br /><span className="text-sm font-normal">مرتفع — يوصى بتقييم مختص</span></div>
              </div>
            </Section>

            {/* Section 8 */}
            <Section title="٨. نظام التوصيات" icon="📋">
              <h3 className="font-heading text-lg text-ink mb-2">إذا كان المؤشر مرتفع (60+):</h3>
              <ul>
                <li><strong>إدراك بصري:</strong> إحالة لأخصائي صعوبات تعلم أو أخصائي نفسي تربوي لتقييم معياري شامل</li>
                <li><strong>ذاكرة عاملة:</strong> إحالة لأخصائي نفسي تربوي لتقييم الذاكرة العاملة</li>
                <li><strong>انتباه:</strong> إحالة لطبيب أطفال نمائي أو أخصائي نفس لتقييم سريري للانتباه</li>
              </ul>
              <h3 className="font-heading text-lg text-ink mt-4 mb-2">إذا كان المؤشر متوسط أو مرتفع (35+):</h3>
              <ul>
                <li><strong>تمارين الإدراك البصري:</strong> 10-15 دقيقة يومياً من ألعاب تركيب الصور والمكعبات</li>
                <li><strong>أنشطة التمييز البصري:</strong> ألعاب إيجاد الفروق، مطابقة الأشكال بظلالها</li>
                <li><strong>تمارين الذاكرة العاملة:</strong> ألعاب تذكر المتتاليات، البطاقات المطابقة، تذكر القوائم</li>
                <li><strong>تقسيم المعلومات:</strong> تقسيم التعليمات الطويلة لخطوات قصيرة وإعادة الطفل لها</li>
                <li><strong>تمارين الانتباه البصري:</strong> ألعاب التصنيف والفرز، إيجاد الأهداف وسط مشتتات</li>
                <li><strong>تقسيم المهام:</strong> فترات قصيرة (10 دقائق) مع استراحات ومؤقت مرئي</li>
              </ul>
              <h3 className="font-heading text-lg text-ink mt-4 mb-2">إذا كانت جميع المؤشرات منخفضة:</h3>
              <p>مؤشرات ضمن المعدل الطبيعي — الاستمرار في تشجيع الألعاب البصرية وإعادة الفرز بعد 6 أشهر.</p>
            </Section>

            {/* Section 9 */}
            <Section title="٩. نظام الثيمات الديناميكي" icon="🎨">
              <h3 className="font-heading text-lg text-ink mb-2">ثيم الولد — "فضاء وأبطال"</h3>
              <ul>
                <li><strong>الألوان:</strong> أزرق (#5B6CF0)، أصفر (#FFD36E)، خلفية زرقاء فاتحة</li>
                <li><strong>قطع التركيب:</strong> صاروخ، طبق طائر، كوكب، نجم، فضائي، مجرة</li>
                <li><strong>المرافقون:</strong> صاروخ، روبو، زيك، تيتو</li>
                <li><strong>عبارات التشجيع:</strong> "بطل!"، "رائع!"، "انطلق!"، "نجم فضاء!"</li>
              </ul>
              <h3 className="font-heading text-lg text-ink mt-4 mb-2">ثيم البنت — "أميرات وحيوانات"</h3>
              <ul>
                <li><strong>الألوان:</strong> وردي (#FF9A8B)، بنفسجي (#C3B5FF)، خلفية وردية فاتحة</li>
                <li><strong>قطع التركيب:</strong> يونيكورن، تاج، وردة، فراشة، أرنب، قوس قزح</li>
                <li><strong>المرافقون:</strong> نونة، هدهد، وردة، ميمي</li>
                <li><strong>عبارات التشجيع:</strong> "جميلة!"، "رائعة!"، "أنتِ أميرة!"، "ممتازة!"</li>
              </ul>
              <h3 className="font-heading text-lg text-ink mt-4 mb-2">محرك الضمائر العربية</h3>
              <p>يستخدم النظام محرك مساعدة نحوي يضبط الضمائر والأفعال تلقائياً حسب جنس الطفل — مثلاً "اسحب القطع" للولد و"اسحبي القطع" للبنت.</p>
            </Section>

            {/* Section 10 */}
            <Section title="١٠. النظام الصوتي" icon="🔊">
              <ul>
                <li><strong>Web Audio API:</strong> توليد المؤثرات الصوتية برمجياً — بدون ملفات صوت خارجية</li>
                <li><strong>أصوات النجاح:</strong> نغمات إيجابية عند الإجابة الصحيحة</li>
                <li><strong>تسخين مسبق:</strong> لضمان عمل الصوت على متصفحات iOS Safari</li>
                <li><strong>زر كتم الصوت:</strong> مرئي دائماً للأهل أثناء الألعاب</li>
              </ul>
            </Section>

            {/* Section 11 */}
            <Section title="١١. الخصوصية وتخزين البيانات" icon="🔒">
              <ul>
                <li><strong>تخزين محلي:</strong> جميع بيانات الجلسات تُخزن في المتصفح (LocalStorage) — لا تُرفع لأي خادم خارجي</li>
                <li><strong>خصوصية كاملة:</strong> لا نطلب معلومات حساسة — الاسم اختياري</li>
                <li><strong>تحكم الأهل:</strong> يمكن حذف أي تقرير في أي وقت</li>
                <li><strong>مشاركة اختيارية:</strong> مشاركة التقرير عبر البريد أو حفظه كملف PDF — باختيار الأهل فقط</li>
              </ul>
            </Section>

            {/* Section 12 */}
            <Section title="١٢. التقنيات المستخدمة" icon="🛠️">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['React', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'Vite', 'React Router', 'Web Audio API', 'LocalStorage', 'html2canvas', 'jsPDF', 'Lucide Icons', 'Context API'].map(t => (
                  <div key={t} className="bg-blue-50 py-2 px-3 rounded-lg text-sm font-semibold text-center text-ink">{t}</div>
                ))}
              </div>
              <h3 className="font-heading text-lg text-ink mt-4 mb-2">الميزات التقنية البارزة</h3>
              <ul>
                <li><strong>دعم RTL كامل:</strong> المنصة بالكامل من اليمين لليسار</li>
                <li><strong>خطوط عربية:</strong> Baloo Bhaijaan 2 للعناوين و Tajawal للنصوص</li>
                <li><strong>تصميم متجاوب:</strong> يعمل على الجوال والكمبيوتر</li>
                <li><strong>Pointer Events:</strong> لضمان سلاسة السحب والإفلات على اللمس والماوس</li>
                <li><strong>تصدير PDF:</strong> html2canvas و jsPDF لتوليد تقارير PDF</li>
                <li><strong>بنية مجزأة:</strong> تنظيم معياري لسهولة الصيانة</li>
              </ul>
            </Section>

            {/* Section 12b — جدول التقنيات */}
            <Section title="جدول التقنيات البرمجية وكيفية استخدامها" icon="🗂️">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-iris text-white">
                      <th className="border border-iris/30 px-3 py-2 text-right font-bold">التقنية</th>
                      <th className="border border-iris/30 px-3 py-2 text-right font-bold">النوع</th>
                      <th className="border border-iris/30 px-3 py-2 text-right font-bold">كيف تم استخدامها في المشروع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TECH_TABLE.map((row, i) => (
                      <tr key={row.name} className={i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}>
                        <td className="border border-border px-3 py-2 font-bold text-ink whitespace-nowrap">{row.name}</td>
                        <td className="border border-border px-3 py-2 text-muted-foreground whitespace-nowrap">{row.type}</td>
                        <td className="border border-border px-3 py-2 text-ink leading-relaxed">{row.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            {/* Section 13 */}
            <Section title="١٣. القيود والملاحظات" icon="⚠️">
              <ul>
                <li><strong>معايير تقديرية:</strong> المعايير الحالية تقديرية وليست معتمدة إكلينيكياً — يجب مراجعتها من قبل متخصصين</li>
                <li><strong>أداة فرز لا تشخيص:</strong> المنصة لا تُشخّص — التشخيص يتطلب تقييماً سريرياً معيارياً</li>
                <li><strong>عوامل مؤثرة:</strong> نتائج الفرز تتأثر بالتعب، وقت اليوم، حالة الطفل، والبيئة</li>
                <li><strong>الفئة العمرية:</strong> مصممة للأطفال 4-10 سنوات</li>
                <li><strong>المتابعة الدورية:</strong> يُنصح بإعادة التقييم كل 6 أشهر لمتابعة التطور</li>
              </ul>
              <div className="bg-amber-50 border-r-4 border-sun p-4 rounded-lg text-sm mt-3">
                <strong className="text-amber-700">إخلاء مسؤولية:</strong> هذه المنصة أداة فرز تعليمية مساعدة، وليست بديلاً عن التقييم أو التشخيص السريري من قبل مختص مؤهل. النتائج يجب ألا تُستخدم لاتخاذ قرارات تعليمية أو طبية دون استشارة مختص.
              </div>
            </Section>

            <div className="text-center text-muted-foreground text-sm py-6">
              منصة مُؤَشرْ — التقييم المبكر (ADHD)<br />
              دليل المشروع الكامل — تم إعداده للتوثيق والمرجعية
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Link to="/">
            <Button variant="outline" size="lg" className="gap-2">
              <Home /> العودة للرئيسية
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <section className="border-b-2 border-sun pb-6 last:border-0">
      <h2 className="font-heading text-xl text-iris font-bold mb-4 flex items-center gap-2">
        <span>{icon}</span> {title}
      </h2>
      <div className="text-ink space-y-3 text-[15px] leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function GameCard({ title, skill, children }) {
  return (
    <div className="bg-cream rounded-xl p-4 my-3 border-r-4 border-iris">
      <div className="font-heading font-bold text-ink mb-1">{title}</div>
      <div className="inline-block bg-iris text-white text-xs px-3 py-1 rounded-full mb-2">{skill}</div>
      <div className="text-sm text-ink leading-relaxed">{children}</div>
    </div>
  );
}

function IndicatorBox({ title, children }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-pink-50 rounded-xl p-4 my-3 border border-blue-100">
      <h4 className="font-heading text-base text-iris font-bold mb-2">{title}</h4>
      <ul className="list-disc mr-5 text-sm space-y-1">{children}</ul>
    </div>
  );
}