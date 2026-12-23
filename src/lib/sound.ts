/**
 * Tiny Web Audio click, built to work on iOS Safari / installed PWAs.
 *
 * iOS only lets an AudioContext start from a real user gesture, and the ringer (silent) switch
 * mutes Web Audio unless the audio session is set to "playback".
 */

let ctx: AudioContext | null = null;
let unlockInstalled = false;

const UNLOCK_EVENTS = ["touchend", "pointerdown", "click"] as const;

function context(): AudioContext | null {
  if (ctx) return ctx;
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    // iOS 16.4+: let Web Audio play even when the silent switch is on.
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
  } catch {
    // Not supported; ignore.
  }
  ctx = new Ctor();
  return ctx;
}

/** Call once on the client. Creates/resumes the AudioContext on the first genuine user gesture. */
export function installAudioUnlock(): void {
  if (unlockInstalled || typeof document === "undefined") return;
  unlockInstalled = true;

  const unlock = () => {
    const c = context();
    if (!c) return;
    void c.resume().then(() => {
      if (c.state === "running") {
        for (const e of UNLOCK_EVENTS) document.removeEventListener(e, unlock, true);
      }
    });
  };
  for (const e of UNLOCK_EVENTS) document.addEventListener(e, unlock, true);
}

/** Short, soft "tick". Safe to call anywhere; silently does nothing if audio is unavailable. */
export function playClick(): void {
  const c = context();
  if (!c) return;
  // Re-resume inside the gesture in case iOS suspended the context (e.g. after backgrounding).
  if (c.state !== "running") void c.resume();

  const now = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(1800, now);
  osc.frequency.exponentialRampToValueAtTime(900, now + 0.04);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.25, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
  osc.connect(gain).connect(c.destination);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };
  osc.start(now);
  osc.stop(now + 0.06);
}
