import { createContext, useContext, useState } from 'react';
import { computeCognitiveProfile } from '@/utils/scoring';
import { saveSession } from '@/lib/sessionStore';
import { getTheme } from '@/lib/themes';

const ScreeningContext = createContext(null);

export const useScreening = () => useContext(ScreeningContext);

export function ScreeningProvider({ children }) {
  const [step, setStep] = useState('consent');
  const [consent, setConsent] = useState(null);
  const [profile, setProfile] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const [games, setGames] = useState({});
  const [sessionId, setSessionId] = useState(null);

  const theme = profile?.gender ? getTheme(profile.gender) : null;

  const setGameResult = (key, result) => setGames((g) => ({ ...g, [key]: result }));

  const finish = () => {
    const result = computeCognitiveProfile({ profile, games });
    const id = Date.now().toString(36);
    saveSession({ id, createdAt: new Date().toISOString(), profile, avatar, games, result });
    setSessionId(id);
    setStep('done');
  };

  const value = {
    step, setStep,
    consent, setConsent,
    profile, setProfile,
    avatar, setAvatar,
    games, setGameResult,
    theme,
    sessionId,
    finish,
  };

  return <ScreeningContext.Provider value={value}>{children}</ScreeningContext.Provider>;
}