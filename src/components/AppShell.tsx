"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { ServiceWorkerRegistration } from "./ServiceWorkerRegistration";

const SidebarContext = createContext<{ open: () => void; close: () => void }>({ open: () => {}, close: () => {} });

export const useSidebar = () => useContext(SidebarContext);

/** Phone-shaped column, centered on wide screens; hosts the sidebar drawer above the current screen. */
export function AppShell({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const controls = { open: () => setOpen(true), close: () => setOpen(false) };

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
