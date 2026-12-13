# 08 — Splash screen

Labels: ready-for-agent
Spec: SPEC.md (Shared chrome → Splash)
Depends on: 01, 07

## Agent Brief

**Category:** enhancement
**Summary:** Animated splash shown once per browser session on entry to `/`.

**Acceptance criteria:**
- [ ] Animation timings match the spec (icon spring, title at 0.35s, subtitle at 0.55s, cross-fade at 1.6s)
- [ ] Shown at most once per session (sessionStorage); never on deep links like `/total`
- [ ] Respects `prefers-reduced-motion` by skipping straight to the app
- [ ] Title and subtitle are localized
