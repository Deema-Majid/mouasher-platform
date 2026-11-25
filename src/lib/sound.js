// Gentle, cheerful UI sounds via Web Audio API — no audio files needed.
let audioCtx = null;
const STORAGE_KEY = 'nabd-sound-muted';

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isMuted() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setMuted(muted) {
  try {
    localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
  } catch {}
  window.dispatchEvent(new CustomEvent('nabd-sound-mute'));
}

export function toggleMuted() {
  const next = !isMuted();
  setMuted(next);
  return next;
}

// Pre-warm the AudioContext within a user gesture (needed for iOS Safari).
export function resumeAudio() {
  getCtx();
}

function tone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
  if (isMuted()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + delay;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

// Cheerful ascending chime for a successful drop / match
export function playSuccess() {
  if (isMuted()) return;
  tone(523.25, 0.14, 'sine', 0.10, 0);    // C5
  tone(659.25, 0.14, 'sine', 0.10, 0.07); // E5
  tone(783.99, 0.22, 'sine', 0.12, 0.14); // G5
}

// Soft single note for a correct tap (memory game)
export function playCorrect() {
  if (isMuted()) return;
  tone(659.25, 0.10, 'sine', 0.08, 0); // E5
}