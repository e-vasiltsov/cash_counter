# 06 — Denominations list and Edit denominations

Labels: ready-for-agent
Spec: SPEC.md (Denominations, Edit denominations)
Depends on: 01, 02, 03 (confirm dialog)

## Agent Brief

**Category:** enhancement
**Summary:** `/denominations` searchable currency list with denomination-count badges, and `/denominations/[code]` editor, statically generated for every currency code.

**Acceptance criteria:**
- [ ] Search always visible; filters by code, localized name or symbol
- [ ] Badge shows how many denominations each currency currently has
- [ ] Edit screen title `Edit {flag} {code}`; Add accepts `,` or `.`, disabled for non-positive/invalid input, duplicates are no-ops, list stays ascending
- [ ] Remove asks for confirmation and also deletes that denomination's count; Home reflects changes
- [ ] Add and remove both update Last edited
- [ ] Back returns to the previous screen (Home or the list)
- [ ] `generateStaticParams` covers all currency codes; unknown code → not found
