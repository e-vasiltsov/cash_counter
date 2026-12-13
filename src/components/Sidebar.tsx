"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Banknote, House, SquareEqual, type LucideIcon } from "lucide-react";
import { useI18n } from "@/i18n/useI18n";

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const items: { href: string; label: string; icon: LucideIcon; active: boolean }[] = [
    { href: "/", label: t.home, icon: House, active: pathname === "/" },
    { href: "/total/", label: t.sidebarTotal, icon: SquareEqual, active: pathname.startsWith("/total") },
    { href: "/denominations/", label: t.currencyBills, icon: Banknote, active: pathname.startsWith("/denominations") },
  ];

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 z-10 bg-black/45 transition-opacity duration-250 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <nav
        aria-label={t.appTitle}
        inert={!isOpen}
        className={`absolute inset-y-0 start-0 z-20 flex w-[280px] flex-col bg-sidebar text-white transition-transform duration-250 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-1.5 px-5 pt-16 pb-6">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img src="/sidebar-icon.png" alt="" className="size-14 rounded-full bg-white p-2" />
          <span className="text-[22px] font-bold">{t.appTitle}</span>
          <span className="text-xs text-white/50">{t.sidebarSubtitle}</span>
        </div>
        <div className="h-px bg-white/15" />
        <ul className="flex flex-col gap-0.5 pt-2">
          {items.map(({ href, label, icon: Icon, active }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3.5 px-5 py-[13px] text-[17px] ${active ? "bg-white/9 text-white" : "text-white/70"}`}
              >
                <Icon size={20} className={active ? "text-[#ff9f0a]" : "text-white/55"} fill="currentColor" fillOpacity={0.25} />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
