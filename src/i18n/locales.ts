export const locales = ["uk", "pl", "ru"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  uk: "Українська",
  pl: "Polski",
  ru: "Русский",
};

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
