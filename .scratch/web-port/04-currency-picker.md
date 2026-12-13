# 04 — Currency picker overlay

Labels: ready-for-agent
Spec: SPEC.md (Home item 2)
Depends on: 03

## Agent Brief

**Category:** enhancement
**Summary:** Full-height searchable sheet overlay on Home for choosing the Selected currency.

**Acceptance criteria:**
- [ ] Card tap opens the sheet within the mobile column; Done, Escape and backdrop close it
- [ ] List sorted by Last edited desc (never-edited keep registry order); selected currency shows orange check
- [ ] Search matches code, localized name or symbol, case-insensitive
- [ ] Selecting a currency closes the sheet, updates Home and persists

**Out of scope:** Routing for the picker (it has no URL).
