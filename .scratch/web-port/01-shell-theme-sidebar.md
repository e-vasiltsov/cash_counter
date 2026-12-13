# 01 — Template cleanup, theme, layout shell, sidebar

Labels: ready-for-agent
Spec: SPEC.md (Shared chrome, Theme)

## Agent Brief

**Category:** enhancement
**Summary:** Replace the create-next-app template with the app shell: theme, centered mobile column, header bar and sidebar navigation.

**Current behavior:** Default Next.js starter page, Geist fonts, template SVGs in `public`.

**Desired behavior:**
- Template page content, template SVGs and Geist fonts removed; system font stack; metadata title "Cash Ledger Pro".
- iOS sidebar icon (`../CashLedgerPro/CashLedgerPro/Assets.xcassets/sidebar-icon.imageset/sidebar-icon.png`) copied in and used as favicon/app icon.
- Theme tokens for light and dark mirroring iOS system colors; orange accent; iOS red destructive.
- Theme: first visit follows `prefers-color-scheme`, toggle stores explicit choice in localStorage, applied before paint by an inline head script (no flash).
- Centered column (~480px max) on wide screens.
- Header bar component (hamburger, title, globe placeholder menu, theme toggle) and sidebar exactly as described in the spec, with routes `/`, `/total`, `/denominations` existing as placeholder pages. Active item reflects the current route; selecting an item navigates and closes the sidebar.
- `lucide-react` added for icons.

**Acceptance criteria:**
- [ ] No template content or assets remain
- [ ] Theme toggle switches and persists across reloads; no flash of wrong theme on load
- [ ] Sidebar opens/closes with animation, backdrop tap closes, navigation works and highlights the active route
- [ ] `npm run build` and `npm run lint` pass

**Out of scope:** Language menu contents (issue 07), screen contents, PWA.

Before coding, read the relevant guide in `node_modules/next/dist/docs/` (see AGENTS.md).
