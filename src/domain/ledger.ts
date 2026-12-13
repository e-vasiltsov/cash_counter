import { CURRENCIES, type Currency } from "../data/currencies";

/** Counts keyed by currency code, then by denomination (as a string key). */
export interface Ledger {
  selectedCurrency: string;
  counts: Record<string, Record<string, number>>;
  /** Epoch ms of the last change per currency code. */
  lastEdited: Record<string, number>;
  customDenominations: Record<string, number[]>;
}

export const DEFAULT_CURRENCY = "USD";

export function emptyLedger(): Ledger {
  return { selectedCurrency: DEFAULT_CURRENCY, counts: {}, lastEdited: {}, customDenominations: {} };
}

export function findCurrency(code: string): Currency | undefined {
  return CURRENCIES.find((c) => c.code === code);
}

const key = (denomination: number) => String(denomination);

export function denominations(s: Ledger, code: string): readonly number[] {
  return s.customDenominations[code] ?? findCurrency(code)?.defaultDenominations ?? [];
}

export function count(s: Ledger, code: string, denomination: number): number {
  return s.counts[code]?.[key(denomination)] ?? 0;
}

export function subtotal(s: Ledger, code: string, denomination: number): number {
  return denomination * count(s, code, denomination);
}

export function total(s: Ledger, code: string): number {
  return denominations(s, code).reduce((sum, d) => sum + subtotal(s, code, d), 0);
}

function withCount(s: Ledger, code: string, denomination: number, value: number, now: number): Ledger {
  return {
    ...s,
    counts: { ...s.counts, [code]: { ...s.counts[code], [key(denomination)]: value } },
    lastEdited: { ...s.lastEdited, [code]: now },
  };
}

export function currenciesByLastEdited(s: Ledger): Currency[] {
  // Array.prototype.sort is stable, so never-edited currencies keep registry order.
  return [...CURRENCIES].sort((a, b) => (s.lastEdited[b.code] ?? 0) - (s.lastEdited[a.code] ?? 0));
}

export function countedCurrencies(s: Ledger): Currency[] {
  return currenciesByLastEdited(s).filter((c) => total(s, c.code) > 0);
}

export const MAX_COUNT = 999_999_999;

export function increment(s: Ledger, code: string, denomination: number, now: number): Ledger {
  return setCount(s, code, denomination, count(s, code, denomination) + 1, now);
}

export function decrement(s: Ledger, code: string, denomination: number, now: number): Ledger {
  const current = count(s, code, denomination);
  if (current <= 0) return s;
  return withCount(s, code, denomination, current - 1, now);
}

export function resetCounts(s: Ledger, code: string, now: number): Ledger {
  return { ...s, counts: { ...s.counts, [code]: {} }, lastEdited: { ...s.lastEdited, [code]: now } };
}

export function addDenomination(s: Ledger, code: string, value: number, now: number): Ledger {
  const current = denominations(s, code);
  if (!(value > 0) || !Number.isFinite(value) || current.includes(value)) return s;
  return {
    ...s,
    customDenominations: { ...s.customDenominations, [code]: [...current, value].sort((a, b) => a - b) },
    lastEdited: { ...s.lastEdited, [code]: now },
  };
}

export function removeDenomination(s: Ledger, code: string, value: number, now: number): Ledger {
  const remaining = { ...s.counts[code] };
  delete remaining[key(value)];
  return {
    ...s,
    customDenominations: { ...s.customDenominations, [code]: denominations(s, code).filter((d) => d !== value) },
    counts: { ...s.counts, [code]: remaining },
    lastEdited: { ...s.lastEdited, [code]: now },
  };
}

export function setCount(s: Ledger, code: string, denomination: number, value: number, now: number): Ledger {
  return withCount(s, code, denomination, Math.max(0, Math.min(MAX_COUNT, Math.trunc(value))), now);
}
