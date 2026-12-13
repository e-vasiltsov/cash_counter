# Client-only static PWA, state in localStorage, language not in the URL

Cash Counter is a web port of a single-user, offline iOS cash calculator, so we ship it as a Next.js static export (`output: 'export'`) installed as a PWA, with all state (counts, custom denominations, selected currency, theme, language) in `localStorage` and the UI language stored as a user preference rather than a `/[locale]/` route segment. There is no server, database, account or sync: a counting session belongs to one device, must work with no network, and nothing in it is worth indexing per language.

## Considered Options

- **Locale route segments (`/en/…`, `/pl/…`) with an i18n library**: rejected; it brings SEO value the app doesn't need and makes language a navigation concern instead of a one-tap preference as on iOS.
- **Server-rendered app with a database**: rejected; it adds hosting, auth and an online dependency to a tool whose whole job is counting cash in hand, offline.

## Consequences

Data lives in one browser profile only; clearing site data erases it, and there is no cross-device sync. Every route must be statically renderable, so dynamic segments (e.g. a currency code) need `generateStaticParams` over the full currency registry.
