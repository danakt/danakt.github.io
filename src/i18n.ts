import { isValidElement, ReactNode } from 'react';

export type Lang = 'ru' | 'en';

export const langs: Lang[] = ['ru', 'en'];

/** Russian lives at the root, English under /en */
export const langFromPath = (pathname: string): Lang =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ru';

/** Route of a language's home page */
export const homePath = (lang: Lang) => (lang === 'en' ? '/en' : '/');

/** Public path of a route: pages are exported with a trailing slash (see next.config.ts) */
export const pagePath = (route: string) => (route === '/' ? '/' : `${route}/`);

/**
 * Pages that exist in both languages: Russian path → English path.
 * A page missing here exists only in its own language.
 */
const translatedPages: Record<string, string> = {
  '/': '/en',
  '/misc': '/en/misc',
};

/** Paths of the page in every language it exists in, keyed by language */
export const pageVersions = (pathname: string): Partial<Record<Lang, string>> => {
  if (langFromPath(pathname) === 'ru') {
    const en = translatedPages[pathname];
    return en == null ? { ru: pathname } : { ru: pathname, en };
  }

  const ru = Object.keys(translatedPages).find((key) => translatedPages[key] === pathname);
  return ru == null ? { en: pathname } : { ru, en: pathname };
};

/** Public URL of a route */
export const pageUrl = (route: string) => `https://danakt.com${route === '/' ? '' : pagePath(route)}`;

/** Text in both languages, or the same text for both */
export type Localized<T = ReactNode> = T | Record<Lang, T>;

const isLocalized = <T,>(value: Localized<T>): value is Record<Lang, T> =>
  typeof value === 'object' && value !== null && !isValidElement(value) && 'ru' in value && 'en' in value;

export const localize = <T,>(value: Localized<T>, lang: Lang): T => (isLocalized(value) ? value[lang] : value);

export const ui = {
  name: { ru: 'Данакт', en: 'Danakt' },
  navigation: { ru: 'Навигация', en: 'Navigation' },
  locale: { ru: 'ru_RU', en: 'en_US' },
  /** Switcher link: written in the language it leads to */
  switchTo: { ru: 'Русский', en: 'English' },
  /** Marks a link to content that exists only in another language */
  onlyIn: {
    ru: { ru: 'на русском', en: 'на английском' },
    en: { ru: 'in Russian', en: 'in English' },
  },
} satisfies Record<string, unknown>;
