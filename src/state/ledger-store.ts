"use client";

import * as ledger from "@/domain/ledger";
import { LEDGER_STORAGE_KEY, parseLedger, serializeLedger } from "@/domain/persistence";
import { createPersistedStore, usePersistedStore } from "./persisted-store";

const store = createPersistedStore<ledger.Ledger>({
  key: LEDGER_STORAGE_KEY,
  parse: parseLedger,
  serialize: serializeLedger,
  serverValue: ledger.emptyLedger(),
});

const actions = {
  selectCurrency: (code: string) => store.set((s) => (s.selectedCurrency === code ? s : { ...s, selectedCurrency: code })),
  increment: (code: string, d: number) => store.set((s) => ledger.increment(s, code, d, Date.now())),
  decrement: (code: string, d: number) => store.set((s) => ledger.decrement(s, code, d, Date.now())),
  setCount: (code: string, d: number, n: number) => store.set((s) => ledger.setCount(s, code, d, n, Date.now())),
  resetCounts: (code: string) => store.set((s) => ledger.resetCounts(s, code, Date.now())),
  addDenomination: (code: string, d: number) => store.set((s) => ledger.addDenomination(s, code, d, Date.now())),
  removeDenomination: (code: string, d: number) => store.set((s) => ledger.removeDenomination(s, code, d, Date.now())),
};

export type LedgerActions = typeof actions;

export function useLedger(): [ledger.Ledger, LedgerActions] {
  return [usePersistedStore(store), actions];
}
