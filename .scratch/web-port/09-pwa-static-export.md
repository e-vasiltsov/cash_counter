# 09 — Static export and PWA

Labels: ready-for-agent
Spec: SPEC.md, docs/adr/0001-client-only-static-pwa.md
Depends on: all previous

## Agent Brief

**Category:** enhancement
**Summary:** Build as a static export and make the app installable and fully usable offline.

**Desired behavior:** `output: 'export'`; web manifest (name "Cash Ledger Pro", orange theme color, icons from the sidebar icon, standalone display, portrait); a minimal service worker caching the app shell and static assets so every route works offline after the first visit. Read the Next.js docs in `node_modules/next/dist/docs/` for the current PWA/manifest guidance first.

**Acceptance criteria:**
- [ ] `npm run build` produces a static `out/` with all routes incl. every `/denominations/[code]`
- [ ] Served statically, the app is installable (manifest + SW valid in Lighthouse/devtools)
- [ ] After one online visit, all routes load and work with the network disabled
