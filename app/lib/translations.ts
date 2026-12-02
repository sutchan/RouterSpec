// Filename: app/lib/translations.ts
// Version: v0.13.29

import type { NestedTranslations } from './i18n/types';
import type { Locale } from './i18n/config';
import { en } from './i18n/en';
import { zh } from './i18n/zh';
import { zhHant } from './i18n/zh-Hant';

export {
  LOCALES,
  DEFAULT_LOCALE,
  FALLBACK_LOCALE,
  HTML_LANG,
  isLocale,
  normalizeLocale,
} from './i18n/config';
export type { Locale } from './i18n/config';

export const translations: Record<Locale, NestedTranslations> = {
  zh,
  'zh-Hant': zhHant,
  en,
};

export type TranslationKey = keyof (typeof translations)['zh'];
