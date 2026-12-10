import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "pt"],
  defaultLocale: "pt",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];

/** Builds a path for `locale`, honoring `localePrefix: "as-needed"`. */
export function localePath(locale: AppLocale, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === routing.defaultLocale) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Removes a leading locale prefix (e.g. `/en/blog` → `/blog`). */
export function stripLocale(pathname: string) {
  const re = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);
  return pathname.replace(re, "") || "/";
}
