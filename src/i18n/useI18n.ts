"use client";

import { useMemo } from "react";
import type { Currency } from "@/data/currencies";
import { CURRENCY_NAMES } from "@/data/currency-names";
import type { LanguageCode } from "@/data/languages";
import { STRINGS } from "@/data/strings";
import { useLanguage } from "@/state/preferences";

export function currencyName(code: string, language: LanguageCode): string {
  return CURRENCY_NAMES[language]?.[code] ?? CURRENCY_NAMES.en[code] ?? code;
}

/** Case-insensitive match on code, localized name or symbol. */
export function matchesCurrency(c: Currency, query: string, language: LanguageCode): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [c.code, currencyName(c.code, language), c.symbol].some((v) => v.toLowerCase().includes(q));
}

export function useI18n() {
  const { language, setLanguage } = useLanguage();
  return useMemo(() => {
    let formatter: Intl.NumberFormat;
    try {
      formatter = new Intl.NumberFormat(language, { maximumFractionDigits: 2 });
    } catch {
      formatter = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });
    }
    return {
      language,
      setLanguage,
      t: STRINGS[language],
      format: (n: number) => formatter.format(n),
      currencyName: (code: string) => currencyName(code, language),
    };
  }, [language, setLanguage]);
}
