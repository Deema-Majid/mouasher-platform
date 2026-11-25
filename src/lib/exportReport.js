import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function generateReportPDF(element, filename = 'report.pdf') {
  const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#FBF7F0' });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgW = pageW;
  const imgH = (canvas.height * imgW) / canvas.width;
  let heightLeft = imgH;
  let position = 0;
  pdf.addImage(imgData, 'PNG', 0, position, imgW, imgH);
  heightLeft -= pageH;
  while (heightLeft > 0) {
    position -= pageH;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgW, imgH);
    heightLeft -= pageH;
  }
  pdf.save(filename);
}

export function buildShareEmail(session, { from, note }) {
  const { profile, result, createdAt } = session;
  const date = new Date(createdAt).toLocaleDateString('ar-EG', { dateStyle: 'long' });
  const lines = [
    'تقرير الفرز المعرفي المبكر',
    '',
    `الطفل: ${profile.name}`,
    `العمر: ${profile.age} سنوات`,
    `الجنس: ${profile.gender === 'girl' ? 'بنت' : 'ولد'}`,
    `التاريخ: ${date}`,
    '',
    'النتائج:',
    `- المؤشر المركّب: ${result.composite.index}% (${result.composite.category.label})`,
    `- الإدراك البصري المكاني: ${result.visualSpatial.index}% (${result.visualSpatial.category.label})`,
    `- الذاكرة العاملة: ${result.workingMemory.index}% (${result.workingMemory.category.label})`,
    `- الانتباه البصري: ${result.attention.index}% (${result.attention.category.label})`,
    '',
    'الملف المعرفي:',
    ...result.radar.map((r) => `- ${r.axis}: ${r.value}`),
    '',
    from ? `المرسل: ${from}` : '',
    note ? `رسالة إضافية:\n${note}` : '',
    '',
    'تنويه: هذه الأدوات للفرز المساند ولا بديل عن التشخيص الطبي الكلينيكي.',
    `يرجى إرفاق ملف PDF (تقرير-${profile.name}.pdf) بهذه الرسالة قبل الإرسال.`,
  ];
  return { subject: `تقرير الفرز المعرفي المبكر - ${profile.name}`, body: lines.filter(Boolean).join('\n') };
}