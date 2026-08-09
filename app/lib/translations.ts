// Filename: lib/translations.ts
// Version: v0.13.10

export type Locale = 'en' | 'zh-CN';

export const locales: Locale[] = ['en', 'zh-CN'];
export const defaultLocale: Locale = 'zh-CN';

import type { NestedTranslations } from './i18n/types';
import { en } from './i18n/en';
import { zhCN } from './i18n/zh-CN';

export const translations: Record<Locale, NestedTranslations> = {
  en,
  'zh-CN': zhCN,
};

export type TranslationKey = keyof typeof translations['zh-CN'];
