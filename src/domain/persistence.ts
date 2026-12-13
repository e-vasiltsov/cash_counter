import { emptyLedger, findCurrency, type Ledger } from "./ledger";

export const LEDGER_STORAGE_KEY = "cashCounter.ledger.v1";

export function serializeLedger(s: Ledger): string {
  return JSON.stringify(s);
}

type Json = Record<string, unknown>;
const isObject = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);
const isCount = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0;
const isPositive = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v > 0;

/** Rebuilds a ledger from storage, keeping only known currencies and well-formed values. */
export function parseLedger(raw: string | null): Ledger {
  const ledger = emptyLedger();
  let data: unknown;
  try {
    data = raw === null ? null : JSON.parse(raw);
  } catch {
    return ledger;
  }
  if (!isObject(data)) return ledger;

  if (typeof data.selectedCurrency === "string" && findCurrency(data.selectedCurrency)) {
    ledger.selectedCurrency = data.selectedCurrency;
  }
  for (const [code, byDenomination] of knownEntries(data.counts)) {
    if (!isObject(byDenomination)) continue;
    const valid = Object.entries(byDenomination).filter(([d, n]) => isPositive(Number(d)) && isCount(n));
    if (valid.length) ledger.counts[code] = Object.fromEntries(valid) as Record<string, number>;
  }
  for (const [code, at] of knownEntries(data.lastEdited)) {
    if (typeof at === "number" && Number.isFinite(at)) ledger.lastEdited[code] = at;
  }
  for (const [code, list] of knownEntries(data.customDenominations)) {
    if (Array.isArray(list)) ledger.customDenominations[code] = list.filter(isPositive).sort((a, b) => a - b);
  }
  return ledger;
}

function knownEntries(v: unknown): [string, unknown][] {
  return isObject(v) ? Object.entries(v).filter(([code]) => findCurrency(code)) : [];
}
