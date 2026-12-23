"use client";

import { useEffect } from "react";
import { withBase } from "@/lib/base-path";
import { initFeedback } from "@/lib/haptics";

export function ServiceWorkerRegistration() {
  // Unlock tap sound on the first touch (iOS requires a user gesture).
  useEffect(() => initFeedback(), []);
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(withBase("/sw.js"), { scope: withBase("/") }).catch(() => {});
  }, []);
  return null;
}
