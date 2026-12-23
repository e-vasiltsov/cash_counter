import { WebHaptics } from "web-haptics";
import { installAudioUnlock, playClick } from "./sound";

/** Two short pulses: a light tap, then a firm one. */
const TAP_PATTERN = [{ duration: 30 }, { delay: 60, duration: 40, intensity: 1 }];

let instance: WebHaptics | undefined;

/**
 * Created on first use so the static export never touches `window`/`navigator` at import time.
 *
 * Deliberately not gated on `WebHaptics.isSupported`: iOS Safari has no Vibration API, and the
 * library falls back to a hidden `<input type="checkbox" switch>` click there (iOS 18+), which
 * produces a system haptic.
 */
function haptics(): WebHaptics {
  instance ??= new WebHaptics();
  return instance;
}

/** Call once on the client so audio is unlocked by the user's first touch. */
export function initFeedback(): void {
  installAudioUnlock();
}

/**
 * Plays the button-tap sound + haptic; never throws and never affects the caller.
 * Must be called synchronously from a user-gesture handler (iOS ignores it otherwise).
 */
export function hapticTap(): void {
  try {
    playClick();
  } catch (err) {
    // Sound is best-effort, but leave a trace for debugging.
    console.warn("[feedback] sound threw:", err);
  }
  try {
    void haptics()
      .trigger(TAP_PATTERN)
      .catch((err) => console.warn("[feedback] haptic rejected:", err));
  } catch (err) {
    // Haptics are best-effort, but leave a trace for debugging.
    console.warn("[feedback] haptic threw:", err);
  }
}
