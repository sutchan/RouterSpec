// Filename: context/translation-context.tsx
// Version: v0.7.1

'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { translations } from '@/lib/translations';
import type { Locale } from '@/lib/types/router';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { createStorage } from '@/lib/storage';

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

const localeStorage = createStorage<Locale>(LOCAL_STORAGE_KEYS.LOCALE, {
  defaultValue: 'zh-CN',
  validator: (value): value is Locale => value === 'en' || value === 'zh-CN'
});

function getBrowserLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-CN';
  const browserLang = navigator.language;
  if (browserLang.startsWith('en')) return 'en';
  return 'zh-CN';
}

function getInitialLocale(): Locale {
  const stored = localeStorage.get();
  if (stored !== 'zh-CN') return stored;
  
  const storedRaw = typeof window !== 'undefined' ? localStorage.getItem('routerspec_' + LOCAL_STORAGE_KEYS.LOCALE) : null;
  if (storedRaw === null) {
    return getBrowserLocale();
  }
  return stored;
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
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localeStorage.set(newLocale);
    document.documentElement.lang = newLocale;
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = (key: string): string => {
    const translationsObj = translations[locale] || translations['zh-CN'];
    return getNestedValue(translationsObj as Record<string, unknown>, key) || getNestedValue(translations['zh-CN'] as Record<string, unknown>, key) || key;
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
