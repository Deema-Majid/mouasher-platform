import { useNavigate } from 'react-router-dom';
import ScreeningHeader from '@/components/screening/ScreeningHeader';
import ConsentStep from '@/components/screening/ConsentStep';
import ProfileStep from '@/components/screening/ProfileStep';
import JigsawGame from '@/components/screening/JigsawGame';
import ShapeShadowGame from '@/components/screening/ShapeShadowGame';
import MemoryGame from '@/components/screening/MemoryGame';
import ColorSortGame from '@/components/screening/ColorSortGame';
import Celebration from '@/components/screening/Celebration';
import AvatarStep from '@/components/screening/AvatarStep';
import GameMascot from '@/components/screening/GameMascot';
import { g } from '@/lib/arabicGender';
import { ScreeningProvider, useScreening } from '@/context/ScreeningContext';

const STEP_INDEX = { consent: 0, profile: 1, avatar: 1, jigsaw: 2, midway1: 2, shapeShadow: 2, midway2: 2, memory: 2, midway3: 2, colorSort: 2, done: 3 };

function ScreeningFlow() {
  const navigate = useNavigate();
  const {
    step,
    setStep,
    setConsent,
    setProfile,
    setGameResult,
    theme,
    profile,
    avatar,
    setAvatar,
    finish,
    sessionId,
  } = useScreening();

  return (
    <div dir="rtl" className="min-h-screen bg-cream">
      <ScreeningHeader current={STEP_INDEX[step] ?? 0} />
      <main className="mx-auto max-w-4xl px-5 pb-16 pt-4">
        {step === 'consent' && <ConsentStep onNext={(c) => { setConsent(c); setStep('profile'); }} />}
        {step === 'profile' && <ProfileStep onNext={(p) => { setProfile(p); setStep('avatar'); }} />}
        {step === 'avatar' && <AvatarStep mascots={theme.mascots} gender={profile.gender} onNext={(m) => { setAvatar(m); setStep('jigsaw'); }} />}
        {step === 'jigsaw' && (
          <JigsawGame theme={theme} onComplete={(r) => { setGameResult('jigsaw', r); setStep('midway1'); }} />
        )}
        {step === 'midway1' && (
          <Celebration title={`${g(profile.gender, 'أحسنتَ', 'أحسنتِ')} يا ${profile.name}!`} text={g(profile.gender, 'أنهيتَ لعبة تركيب الصورة. استعد للعبة المطابقة!', 'أنهيتِ لعبة تركيب الصورة. استعدي للعبة المطابقة!')} cta="اللعبة التالية" onNext={() => setStep('shapeShadow')} />
        )}
        {step === 'shapeShadow' && (
          <ShapeShadowGame theme={theme} onComplete={(r) => { setGameResult('shapeShadow', r); setStep('midway2'); }} />
        )}
        {step === 'midway2' && (
          <Celebration title={g(profile.gender, 'رائع!', 'رائعة!')} text={g(profile.gender, 'أنهيتَ لعبة مطابقة الأشكال. استعد للعبة الذاكرة!', 'أنهيتِ لعبة مطابقة الأشكال. استعدي للعبة الذاكرة!')} cta="اللعبة التالية" onNext={() => setStep('memory')} />
        )}
        {step === 'memory' && (
          <MemoryGame theme={theme} onComplete={(r) => { setGameResult('memory', r); setStep('midway3'); }} />
        )}
        {step === 'midway3' && (
          <Celebration title={g(profile.gender, 'ممتاز!', 'ممتازة!')} text={g(profile.gender, 'أنهيتَ لعبة الذاكرة. استعد للعبة الأخيرة!', 'أنهيتِ لعبة الذاكرة. استعدي للعبة الأخيرة!')} cta="اللعبة الأخيرة" onNext={() => setStep('colorSort')} />
        )}
        {step === 'colorSort' && (
          <ColorSortGame theme={theme} onComplete={(r) => { setGameResult('colorSort', r); finish(); }} />
        )}
        {step === 'done' && (
          <Celebration title={g(profile.gender, 'بطل حقيقي!', 'بطلة حقيقية!')} text={g(profile.gender, 'انتهت جميع الألعاب. شكراً لكَ! يمكن لولي الأمر أو المعلم الآن الاطلاع على التقرير.', 'انتهت جميع الألعاب. شكراً لكِ! يمكن لولي الأمر أو المعلم الآن الاطلاع على التقرير.')} cta="عرض التقرير" onNext={() => navigate(`/report?id=${sessionId}`)} />
        )}
        {['jigsaw', 'midway1', 'shapeShadow', 'midway2', 'memory', 'midway3', 'colorSort'].includes(step) && avatar && (
          <GameMascot mascot={avatar} praise={theme?.praise} color={theme?.palette?.primary} />
        )}
      </main>
    </div>
  );
}

export default function ScreeningPage() {
  return (
    <ScreeningProvider>
      <ScreeningFlow />
    </ScreeningProvider>
  );
}