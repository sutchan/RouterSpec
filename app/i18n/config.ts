// Filename: i18n/config.ts
// Version: v0.6.0

import { notFound } from 'next/navigation';

export const locales = [
  'ar',
  'cs',
  'en',
  'es',
  'hi',
  'id',
  'it',
  'nl',
  'pl',
  'sv',
  'th',
  'tr',
  'ru',
  'vi',
  'zh-cn',
  'zh-tw'
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'zh-cn';

export const localeNames: Record<Locale, string> = {
  ar: 'العربية',
  cs: 'Čeština',
  en: 'English',
  es: 'Español',
  hi: 'हिंदी',
  id: 'Bahasa Indonesia',
  it: 'Italiano',
  nl: 'Nederlands',
  pl: 'Polski',
  sv: 'Svenska',
  th: 'ไทย',
  tr: 'Türkçe',
  ru: 'Русский',
  vi: 'Tiếng Việt',
  'zh-cn': '简体中文',
  'zh-tw': '繁體中文'
};

export const rtlLocales: Locale[] = ['ar'];

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return rtlLocales.includes(locale) ? 'rtl' : 'ltr';
}

export function getMessages(locale: Locale) {
  try {
    return require(`./messages/${locale}.json`);
  } catch (error) {
    notFound();
  }
}
