import { WebHaptics } from "web-haptics";

/** Two short pulses: a light tap, then a firm one. */
const TAP_PATTERN = [{ duration: 30 }, { delay: 60, duration: 40, intensity: 1 }];

let instance: WebHaptics | null | undefined;

/** Created on first use so the static export never touches `window`/`navigator` at import time. */
function haptics(): WebHaptics | null {
  if (instance === undefined) instance = WebHaptics.isSupported ? new WebHaptics() : null;
  return instance;
}

/** Plays the button-tap haptic where supported; never throws and never affects the caller. */
export function hapticTap(): void {
  try {
    haptics()?.trigger(TAP_PATTERN).catch(() => {});
  } catch {
    // Haptics are best-effort.
  }
}
