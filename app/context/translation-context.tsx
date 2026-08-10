// Filename: context/translation-context.tsx
// Version: v0.13.20

'use client';

import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import { translations } from '@/lib/translations';
import type { Locale } from '@/lib/types/router';
import { localeStorage } from '@/lib/storage';

export type { Locale };
export const locales: Locale[] = ['en', 'zh-CN'];
export const defaultLocale: Locale = 'zh-CN';

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  interpolate: (str: string, values: Record<string, string | number>) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

function getBrowserFallbackLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-CN';
  const browserLang = navigator.language;
  return browserLang.startsWith('en') ? 'en' : 'zh-CN';
}

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return typeof current === 'string' ? current : path;
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored = localeStorage.load();
    return stored || getBrowserFallbackLocale();
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Memoize context value to prevent unnecessary re-renders of consuming components.
  // locale/setLocale/t/interpolate only depend on `locale`, so they are defined inside the memo.
  const value = useMemo(() => {
    const setLocale = (newLocale: Locale) => {
      setLocaleState(newLocale);
      localeStorage.save(newLocale);
    };

    const t = (key: string): string => {
      const dict = translations[locale];
      const val = dict ? getNestedValue(dict as Record<string, unknown>, key) : undefined;
      if (val !== undefined) return val;
      const fallback = getNestedValue(translations[defaultLocale] as Record<string, unknown>, key);
      return fallback !== undefined ? fallback : key;
    };

    const interpolate = (str: string, values: Record<string, string | number>): string => {
      return str.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? `{${k}}`));
    };

    return { locale, setLocale, t, interpolate };
  }, [locale]);

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}
