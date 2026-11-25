import { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { isMuted, toggleMuted } from '@/lib/sound';

export default function SoundToggle({ className = '' }) {
  const [muted, setMuted] = useState(isMuted());

  useEffect(() => {
    const handler = () => setMuted(isMuted());
    window.addEventListener('nabd-sound-mute', handler);
    return () => window.removeEventListener('nabd-sound-mute', handler);
  }, []);

  return (
    <button
      type="button"
      onClick={() => toggleMuted()}
      aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
      title={muted ? 'تشغيل المؤثرات الصوتية' : 'كتم المؤثرات الصوتية'}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white/80 text-muted-foreground shadow-sm transition hover:text-ink ${className}`}
    >
      {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
    </button>
  );
}