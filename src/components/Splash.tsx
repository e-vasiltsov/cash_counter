"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/useI18n";
import { withBase } from "@/lib/base-path";

/**
 * Plays once per session when "/" is the first page. Visibility is decided before paint
 * by the boot script (`data-splash` on <html>) and the animation is pure CSS, so it starts
 * before hydration; React only removes the node once it has faded out.
 */
export function Splash() {
  const { t } = useI18n();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.splash !== "play") return;
    const timer = setTimeout(() => {
      root.dataset.splash = "skip";
      setDone(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;
  return (
    <div aria-hidden className="splash absolute inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-bg">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
      <img
        src={withBase("/sidebar-icon.png")}
        alt=""
        className="splash-icon size-[300px] max-w-[80vw] rounded-full bg-white p-6 shadow-[0_4px_12px_rgb(0_0_0/0.08)]"
      />
      <div className="flex flex-col items-center gap-1.5">
        <span className="splash-title text-[28px] font-bold">{t.appTitle}</span>
        <span className="splash-subtitle text-[15px] text-label-secondary">{t.splashSubtitle}</span>
      </div>
    </div>
  );
}
