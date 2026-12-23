import { WebHaptics } from "web-haptics";

/** Two short pulses: a light tap, then a firm one. */
const TAP_PATTERN = [{ duration: 30 }, { delay: 60, duration: 40, intensity: 1 }];

let instance: WebHaptics | null | undefined;

/** Created on first use so the static export never touches `window`/`navigator` at import time. */
function haptics(): WebHaptics | null {
  if (instance === undefined) {
    console.log("[haptics] isSupported:", WebHaptics.isSupported);
    instance = WebHaptics.isSupported ? new WebHaptics({
      debug: true
    }) : null;
  }
  return instance;
}

/** Plays the button-tap haptic where supported; never throws and never affects the caller. */
export function hapticTap(): void {
  console.log("[haptics] hapticTap called");
  try {
    const h = haptics();
    if (!h) {
      console.log("[haptics] skipped: unsupported");
      return;
    }
    h.trigger(TAP_PATTERN).then(
      () => console.log("[haptics] trigger resolved"),
      (err) => console.log("[haptics] trigger rejected:", err),
    );
  } catch (err) {
    // Haptics are best-effort.
    console.log("[haptics] threw:", err);
  }
}
