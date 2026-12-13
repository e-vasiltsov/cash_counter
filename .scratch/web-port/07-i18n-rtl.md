# 07 — All 21 languages, currency names, RTL

Labels: ready-for-agent
Spec: SPEC.md (Language)
Depends on: 01–06

## Agent Brief

**Category:** enhancement
**Summary:** Port every `AppStrings` dictionary and every currency-name translation from the iOS app verbatim as typed TS, wire up the globe menu, number-formatting locale and RTL.

**Acceptance criteria:**
- [ ] All 21 languages selectable from the globe menu (flag + native name, check on current); choice persists
- [ ] First visit uses the browser language if supported, else English
- [ ] Every visible string comes from the dictionaries; the TS type forces every language to define every key
- [ ] Currency names localized, falling back to English then the code
- [ ] `ar` and `ur` set `dir="rtl"`; `<html lang>` follows the selection
- [ ] Numbers formatted with the selected language's locale
- [ ] Search on picker/denominations matches localized names

**Out of scope:** Locale URL segments, i18n libraries.
