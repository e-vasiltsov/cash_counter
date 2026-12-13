# 03 — Home counter screen

Labels: ready-for-agent
Spec: SPEC.md (Home items 1, 3–6)
Depends on: 01, 02

## Agent Brief

**Category:** enhancement
**Summary:** Build the Home screen: currency card, denomination table with steppers and count inputs, Edit/Clear buttons, confirm dialog, sticky total footer.

**Desired behavior:** As in the spec. The currency card is present but may open nothing until issue 04. "Edit Denominations" navigates to `/denominations/[selected code]`. Clear All uses a reusable native `<dialog>` confirm component styled like an iOS alert (to be reused in issue 06). Count input accepts digits only, max 9, updates the store live, and resyncs from the store when not focused or when the selected currency changes. Numbers formatted with `Intl.NumberFormat`, 0–2 fraction digits.

**Acceptance criteria:**
- [ ] +/− and typing update the row subtotal and the footer total immediately and persist across reload
- [ ] Minus is gray and inert at 0
- [ ] Clear All → confirm → all counts of the selected currency are 0; Cancel changes nothing
- [ ] Footer stays pinned while the table scrolls
- [ ] Matches the iOS visual layout in light and dark

**Out of scope:** Currency picker overlay (04), language strings (07 — use English for now via a strings lookup that 07 will extend).
