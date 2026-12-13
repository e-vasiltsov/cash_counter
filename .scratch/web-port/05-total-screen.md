# 05 — Total screen

Labels: ready-for-agent
Spec: SPEC.md (Total)
Depends on: 01, 02

## Agent Brief

**Category:** enhancement
**Summary:** `/total` lists Counted currencies sorted by Last edited desc, with empty state.

**Acceptance criteria:**
- [ ] Only currencies with Total > 0 appear, most recently edited first
- [ ] Row layout matches the spec; total in orange
- [ ] Tapping a row selects the currency and navigates to `/`
- [ ] Empty state shows tray icon + "No counted currencies yet"
