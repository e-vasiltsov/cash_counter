# 02 — Domain module, persisted store, data port, tests

Labels: ready-for-agent
Spec: SPEC.md (Domain rules)

## Agent Brief

**Category:** enhancement
**Summary:** Port the currency registry and default denominations, and build a pure domain module plus a localStorage-backed store, covered by Vitest.

**Desired behavior:**
- One-off conversion of the iOS currency registry (code, flag, symbol, region order) and per-currency default denominations into committed TS data. The Swift project is not referenced at runtime/build time.
- Pure domain functions over an `AppState` (selected currency code, counts, lastEdited, customDenominations): `denominations`, `count`, `subtotal`, `total`, `increment`, `decrement`, `setCount` (clamp 0…999,999,999), `resetCounts`, `addDenomination` (positive, unique, sorted; updates Last edited), `removeDenomination` (also deletes its count; updates Last edited), `selectCurrency`, `currenciesByLastEdited`, `countedCurrencies`.
- Amounts are plain `number`s.
- Store: hand-written, `useSyncExternalStore`, persists to localStorage on every change, tolerant of missing/corrupt data and unknown currency codes. No state library.
- Vitest set up with an `npm test` script.

**Acceptance criteria:**
- [ ] 118 currencies with defaults identical to iOS
- [ ] Unit tests for every domain function incl. clamp, decrement floor, first-edit copies defaults, remove deletes count, add/remove/count changes update Last edited, sorting, counted filter, persistence round-trip and corrupt-storage fallback
- [ ] `npm test` passes

**Out of scope:** UI, translations (issue 07).
