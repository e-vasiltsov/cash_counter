# Spec: Web port of CashLedgerPro

Replace the create-next-app template with a faithful web port of the CashLedgerPro iOS app (reference source: `../CashLedgerPro/CashLedgerPro/`). Vocabulary follows `GLOSSARY.md`; architecture follows `docs/adr/0001-client-only-static-pwa.md`.

## Principles

- **Strict parity** with the iOS app's screens, behavior and look. No new features (no export, reset-to-defaults, accounts, conversion, haptics/vibration).
- **One intentional deviation:** adding a **Denomination** updates **Last edited** (iOS only did so on removal).
- **Mobile-first:** phone-width UI; on wide screens a centered column (~480px). No separate desktop layout. Sidebar and overlays live inside that column.
- **Fully client-side, offline-capable:** static export, PWA (manifest + service worker), all state in `localStorage`.

## Routes

| Route | Screen | iOS source |
|---|---|---|
| `/` | Home (counter) | `HomeView`, `CurrencyPickerView`, `DenominationTableView`, `DenominationRowView`, `TotalFooterView` |
| `/total` | Total (counted currencies) | `TotalView` |
| `/denominations` | Denominations (currency list) | `DenominationsView` |
| `/denominations/[code]` | Edit denominations for one currency | `EditDenominationsView` |

`[code]` is pre-rendered for every currency in the registry. The currency picker is an overlay on `/`, not a route. "Edit Denominations" on Home navigates to `/denominations/[selected code]`; back/Done returns to the previous screen.

## Shared chrome

- **Header bar** (every screen): left hamburger (opens sidebar), centered bold title, right globe (language menu: flag + native name, checkmark on current) and sun/moon theme toggle. All icons orange. Subtle bottom shadow.
- **Sidebar**: 280px drawer sliding from the left (0.25s ease-in-out) over a black 45% backdrop (tap to close). Background `#141419` (rgb 0.08/0.08/0.1), always dark. Header: app icon in white circle (56px), title "Cash Ledger Pro", tagline at 50% white. Items: Home (house), Total (equals-square), Denominations (banknote). Active item: orange icon, white text, 9% white background; inactive: 55%/70% white.
- **Splash** (`/` only, once per browser session): app icon 300px in white circle with soft shadow, spring scale 0.5→1 + fade; title fades/slides up at 0.35s; subtitle fades at 0.55s; cross-fades to app at 1.6s. Never blocks deep links.

## Home

1. **Currency card**: rounded (14) secondary-background card — flag (large), code (bold), localized currency name (secondary), symbol (orange, large), orange chevron. Opens the picker.
2. **Picker overlay**: full-height sheet, title "Select Currency", orange "Done", search field (matches code, localized name, symbol; case-insensitive), list sorted by **Last edited** desc; rows: flag, code, name, symbol, orange check on **Selected currency**. Selecting closes it. Escape/backdrop closes.
3. **Denomination table**: header row on gray-6 background with three orange icons (banknote | number | sum). One row per denomination (ascending): `value ×` right-aligned | `(−) [count input] (+)` | `= subtotal` left-aligned. Minus is orange when count > 0, else gray. Count input: numeric only, max 9 digits, rounded (8) tertiary-fill, orange 1.5px ring when focused, tabular digits. Subtotal orange + semibold when > 0.
4. **Buttons**: "Edit Denominations" (orange text on 10% orange, sliders icon) and "Clear All" (red text on 10% red, trash icon), side by side, radius 12.
5. **Clear All** opens a confirm dialog "Reset All Counts" with message `flag code`, red "Reset" and "Cancel". Confirm → **Reset counts**.
6. **Total footer** (sticky bottom): 2px top rule in foreground color; "Total" bold left; `flag code  total` bold right, tabular digits.

## Total

List (inset-grouped style) of **Counted currencies** sorted by **Last edited** desc. Row: flag (32px), code + localized name, symbol (secondary), total (orange, semibold, larger). Tapping selects that currency and navigates to `/`. Empty state: tray icon (48px) + "No counted currencies yet", centered, secondary color.

## Denominations

Search field always visible ("Search currency or code"). Section header "Choose a currency to edit its denominations". All currencies in registry order (filtered by search). Row: flag, code, name, symbol, orange count badge (capsule, 12% orange) of how many denominations the currency has. Row → `/denominations/[code]`.

## Edit denominations

Title `Edit {flag} {code}`. Top bar: decimal input (placeholder "e.g. 50", accepts `,` or `.`) + "Add" button (orange, gray and disabled when input isn't a positive number). Adding a duplicate or non-positive value is a no-op; list stays sorted ascending; input clears on add. Section "Denominations" lists values with a red minus-circle; tapping asks "Remove Denomination" with message `'value'?`, red "Remove" / "Cancel". Removal also deletes that denomination's count. Empty list shows "—".

## Domain rules

- Amounts are plain JS `number`s; rounding happens only at display (0–2 fraction digits, `Intl.NumberFormat` with the app language's locale).
- **Count** clamped to 0…999,999,999; decrement never goes below 0.
- **Denominations** of a currency = **Custom denominations** if any edit happened, else **Default denominations**. First edit copies defaults then applies the change.
- **Last edited** updates on increment, decrement, set count, reset counts, add and remove denomination.
- Persisted state: selected currency code, counts per currency per denomination, last-edited timestamps, custom denominations; plus theme and language preferences. Unknown currency codes are ignored on load; corrupt storage falls back to defaults.

## Theme

Light/dark following iOS system colors (background, secondary/tertiary backgrounds, gray-6, separators, secondary label). First visit follows `prefers-color-scheme`; toggle stores an explicit choice. Applied by an inline head script before paint (no flash). Accent: iOS orange `#FF9500` (dark `#FF9F0A`); destructive: iOS red. Font: system stack (`-apple-system, BlinkMacSystemFont, "SF Pro", …`). Icons: `lucide-react`.

## Language

All 21 iOS languages (en, pl, ru, zh, hi, es, ar, fr, bn, pt, ur, id, de, ja, pcm, mr, te, tr, ta, vi, uk) with all UI strings and currency-name translations ported verbatim. Default = browser language if supported, else English; missing currency-name translation falls back to English, then the code. `ar` and `ur` set `dir="rtl"`. `<html lang>` follows the selection.

## Out of scope

Server, database, auth, sync, locale URLs, currency conversion, cross-currency totals, import from the iOS app, E2E tests, haptics/vibration, any feature not in the iOS app.
