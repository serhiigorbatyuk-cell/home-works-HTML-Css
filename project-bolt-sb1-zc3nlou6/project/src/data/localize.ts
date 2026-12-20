import type { LanguageCode } from '@/data/translations';

export type Localized = Record<LanguageCode, string>;

/** Build a localized string from values in language order: en, uk, pl, de, fr, es, it, ro, tr, cs. */
export const localize = (
  en: string,
  uk: string,
  pl: string,
  de: string,
  fr: string,
  es: string,
  it: string,
  ro: string,
  tr: string,
  cs: string,
): Localized => ({ en, uk, pl, de, fr, es, it, ro, tr, cs });

/** Mostly proper names: same in every language except Ukrainian. */
export const localizeWithUk = (base: string, uk: string): Localized => ({
  en: base,
  uk,
  pl: base,
  de: base,
  fr: base,
  es: base,
  it: base,
  ro: base,
  tr: base,
  cs: base,
});

/** Short UI helper copy: English everywhere except Ukrainian. */
export const localizeEnUk = (en: string, uk: string): Localized => localizeWithUk(en, uk);

export const pickLocalized = (text: Localized, language: LanguageCode): string => text[language] ?? text.en;
