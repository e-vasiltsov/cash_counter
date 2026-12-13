"use client";

import { Check, Globe, Menu, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LANGUAGES } from "@/data/languages";
import { useI18n } from "@/i18n/useI18n";
import { useTheme } from "@/state/preferences";
import { useSidebar } from "./AppShell";

const iconButton = "flex size-11 items-center justify-center text-accent";

/** Top bar shared by every screen: leading control, centered title, language menu and theme toggle. */
export function HeaderBar({ title, leading }: { title: string; leading?: ReactNode }) {
  const sidebar = useSidebar();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="relative z-[5] flex shrink-0 items-center bg-bg px-3 shadow-[0_3px_6px_rgb(0_0_0/0.12)]">
      {leading ?? (
        <button type="button" aria-label="Menu" onClick={sidebar.open} className={iconButton}>
          <Menu size={24} />
        </button>
      )}
      <h1 className="flex-1 truncate px-2 text-center text-[17px] font-bold">{title}</h1>
      <LanguageMenu />
      <button type="button" aria-label="Toggle theme" onClick={toggleTheme} className={iconButton}>
        {theme === "dark" ? <Sun size={22} fill="currentColor" /> : <Moon size={22} fill="currentColor" />}
      </button>
    </header>
  );
}

function LanguageMenu() {
  const { language, setLanguage } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label="Language" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={iconButton}>
        <Globe size={22} />
      </button>
      {open && (
        <ul
          role="menu"
          className="absolute end-0 top-11 z-30 max-h-[70dvh] w-60 overflow-y-auto rounded-xl bg-sheet/95 py-1 shadow-[0_8px_30px_rgb(0_0_0/0.25)] backdrop-blur-xl"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={l.code === language}
                onClick={() => {
                  setLanguage(l.code);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 border-b border-separator/50 px-4 py-2.5 text-start text-[17px] last:border-0"
              >
                <span className="w-5">{l.code === language && <Check size={18} />}</span>
                <span>{l.flag}</span>
                <span>{l.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
