"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/state/preferences";
import { ServiceWorkerRegistration } from "./ServiceWorkerRegistration";
import { Sidebar } from "./Sidebar";

const SidebarContext = createContext<{ open: () => void; close: () => void }>({ open: () => {}, close: () => {} });
export const useSidebar = () => useContext(SidebarContext);

let navigatedInApp = false;
/** True once the user has moved between screens, so "back" stays inside the app. */
export const hasInAppHistory = () => navigatedInApp;

/** Phone-shaped column, centered on wide screens; hosts the sidebar drawer above the current screen. */
export function AppShell({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const controls = useMemo(() => ({ open: () => setOpen(true), close: () => setOpen(false) }), []);
  useTrackInAppNavigation();
  useRevealWhenLanguageRendered();

  return (
    <SidebarContext.Provider value={controls}>
      <div className="relative mx-auto flex h-dvh max-w-[480px] flex-col overflow-hidden bg-bg shadow-[0_0_40px_rgb(0_0_0/0.08)]">
        <div className="flex min-h-0 flex-1 flex-col" inert={isOpen}>
          {children}
        </div>
        <Sidebar isOpen={isOpen} onClose={controls.close} />
      </div>
      <ServiceWorkerRegistration />
    </SidebarContext.Provider>
  );
}

function useTrackInAppNavigation() {
  const pathname = usePathname();
  const first = useRef(pathname);
  useEffect(() => {
    if (pathname !== first.current) navigatedInApp = true;
  }, [pathname]);
}

/**
 * Static HTML is prerendered in English. For other languages the boot script hides the page
 * (`data-lang-pending`) until React has rendered the stored language, avoiding an English flash.
 */
function useRevealWhenLanguageRendered() {
  const { language } = useLanguage();
  useLayoutEffect(() => {
    if (language === document.documentElement.lang) document.documentElement.removeAttribute("data-lang-pending");
  }, [language]);
}
