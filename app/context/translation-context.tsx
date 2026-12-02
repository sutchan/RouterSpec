// Filename: app/context/translation-context.tsx
// Version: v0.13.29

'use client';

import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import {
  translations,
  DEFAULT_LOCALE,
  FALLBACK_LOCALE,
  HTML_LANG,
  LOCALES,
  isLocale,
  normalizeLocale,
  type Locale,
} from '@/lib/translations';
import { localeStorage } from '@/lib/storage';

export type { Locale } from '@/lib/translations';
export const locales: readonly Locale[] = LOCALES;
export const defaultLocale: Locale = DEFAULT_LOCALE;

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  interpolate: (str: string, values: Record<string, string | number>) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// 返回 undefined 表示词条缺失，使回退链真正生效
function getNestedValue(obj: Record<string, unknown>, path: string): string | undefined {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  // SSR 与首帧固定为默认简中，挂载后再按存储偏好或浏览器语言恢复
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const stored = localeStorage.has()
      ? localeStorage.load()
      : normalizeLocale(typeof navigator !== 'undefined' ? navigator.language : undefined);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 挂载后恢复语言偏好属合法初始化
    setLocaleState(isLocale(stored) ? stored : FALLBACK_LOCALE);
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  const value = useMemo(() => {
    const setLocale = (newLocale: Locale) => {
      if (!isLocale(newLocale)) return;
      setLocaleState(newLocale);
      localeStorage.save(newLocale);
    };

    const t = (key: string): string => {
      const primary = getNestedValue(translations[locale] as Record<string, unknown>, key);
      if (primary !== undefined) return primary;
      // 繁中/英文缺失词条回退简中
      const fallback = getNestedValue(
        translations[FALLBACK_LOCALE] as Record<string, unknown>,
        key,
      );
      return fallback ?? key;
    };

    const interpolate = (str: string, values: Record<string, string | number>): string =>
      str.replace(/\{(\w+)\}/g, (_match, k: string) => String(values[k] ?? `{${k}}`));

    return { locale, setLocale, t, interpolate };
  }, [locale]);

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}
