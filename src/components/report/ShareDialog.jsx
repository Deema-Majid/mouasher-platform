import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Mail } from 'lucide-react';
import { generateReportPDF, buildShareEmail } from '@/lib/exportReport';

export default function ShareDialog({ open, onOpenChange, session, contentRef }) {
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const valid = /\S+@\S+\.\S+/.test(to);

  const submit = async () => {
    if (!valid || !contentRef.current) return;
    setBusy(true);
    try {
      await generateReportPDF(contentRef.current, `تقرير-${session.profile.name}.pdf`);
      const { subject, body } = buildShareEmail(session, { from, note });
      window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      onOpenChange(false);
    } catch {
      alert('تعذّر إنشاء ملف التقرير. حاول مرة أخرى.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Mail className="h-5 w-5 text-iris" /> مشاركة التقرير عبر البريد</DialogTitle>
          <DialogDescription>سيتم تنزيل ملف PDF للتقرير وفتح برنامج البريد لديك. أرفق الملف المنزّل بالرسالة قبل الإرسال للمختص.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>بريد المستلم (المعالج المختص)</Label>
            <Input type="email" value={to} onChange={(e) => setTo(e.target.value)} placeholder="specialist@example.com" className="mt-1.5" dir="ltr" />
          </div>
          <div>
            <Label>اسم المرسل (ولي الأمر)</Label>
            <Input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="مثال: والد نجم" className="mt-1.5" />
          </div>
          <div>
            <Label>رسالة إضافية (اختياري)</Label>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-1.5" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline" disabled={busy}>إلغاء</Button></DialogClose>
          <Button onClick={submit} disabled={!valid || busy}>
            {busy ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : <Mail className="ml-2 h-4 w-4" />}
            تنزيل الملف وفتح البريد
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}