"use client";

import { LANGUAGES, type LanguageCode } from "@/data/languages";
import { LANGUAGE_KEY, RTL_LANGUAGES, THEME_KEY } from "./keys";
import { createPersistedStore, usePersistedStore } from "./persisted-store";

export type Theme = "light" | "dark";

const themeStore = createPersistedStore<Theme>({
  key: THEME_KEY,
  // The boot script always stores a theme before React runs; the fallback is for blocked storage.
  parse: (raw) => (raw === "dark" || raw === "light" ? raw : (document.documentElement.dataset.theme as Theme) ?? "light"),
  serialize: (t) => t,
  serverValue: "light",
  onChange: (t) => document.documentElement.setAttribute("data-theme", t),
});

export function useTheme() {
  const theme = usePersistedStore(themeStore);
  return { theme, toggleTheme: () => themeStore.set((t) => (t === "dark" ? "light" : "dark")) };
}

const isLanguage = (v: unknown): v is LanguageCode => LANGUAGES.some((l) => l.code === v);

const languageStore = createPersistedStore<LanguageCode>({
  key: LANGUAGE_KEY,
  // Without a stored choice, use what the boot script resolved from the browser language.
  parse: (raw) => (isLanguage(raw) ? raw : isLanguage(document.documentElement.lang) ? document.documentElement.lang : "en"),
  serialize: (l) => l,
  serverValue: "en",
  onChange: (l) => {
    document.documentElement.lang = l;
    document.documentElement.dir = RTL_LANGUAGES.includes(l) ? "rtl" : "ltr";
  },
});

export function useLanguage() {
  const language = usePersistedStore(languageStore);
  return { language, setLanguage: (l: LanguageCode) => languageStore.set(l) };
}
