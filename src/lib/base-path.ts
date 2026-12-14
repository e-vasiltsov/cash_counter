/**
 * URL prefix the app is served under: "" at a domain root, "/cash_counter" on a GitHub
 * project page. Set at build time via NEXT_PUBLIC_BASE_PATH (see next.config.ts).
 * Next.js prefixes <Link>, router and /_next assets itself; use `withBase` for everything else.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => `${BASE_PATH}${path}`;
