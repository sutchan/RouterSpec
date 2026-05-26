// Filename: context/translation-context.tsx
// Version: v0.7.0

'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { translations } from '@/lib/translations';
import type { Locale } from '@/lib/types/router';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';

export type { Locale };
export const locales: Locale[] = ['en', 'zh-CN'];
export const defaultLocale: Locale = 'zh-CN';

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  interpolate: (str: string, values: Record<string, string | number>) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

function getStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-CN';
  const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.LOCALE) as Locale;
  if (stored === 'en' || stored === 'zh-CN') return stored;
  const browserLang = navigator.language;
  if (browserLang.startsWith('en')) return 'en';
  return 'zh-CN';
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
    if (typeof window === 'undefined') return defaultLocale;
    return defaultLocale;
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem(LOCAL_STORAGE_KEYS.LOCALE, newLocale);
    document.documentElement.lang = newLocale;
  };

  useEffect(() => {
    if (mounted) {
      const storedLocale = getStoredLocale();
      setLocaleState(storedLocale);
      document.documentElement.lang = storedLocale;
    }
  }, [mounted]);

  const t = (key: string): string => {
    const translationsObj = translations[locale] || translations[defaultLocale];
    return getNestedValue(translationsObj as Record<string, unknown>, key) || getNestedValue(translations[defaultLocale] as Record<string, unknown>, key) || key;
  };

  const interpolateFn = (str: string, values: Record<string, string | number>): string => {
    return str.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
  };

  return (
    <TranslationContext.Provider value={{ locale, setLocale, t, interpolate: interpolateFn }}>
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
