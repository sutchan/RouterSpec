// Filename: context/translation-context.tsx
// Version: v0.6.0

'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Locale, type TranslationKey, t as translate, interpolate } from '@/lib/translations';

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
  interpolate: (str: string, values: Record<string, string | number>) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

function getStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-CN';
  const stored = localStorage.getItem('locale') as Locale;
  if (stored === 'en' || stored === 'zh-CN') return stored;
  const browserLang = navigator.language;
  if (browserLang.startsWith('en')) return 'en';
  return 'zh-CN';
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getStoredLocale);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
    document.documentElement.lang = newLocale;
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = (key: TranslationKey): string => {
    return translate(key, locale);
  };

  return (
    <TranslationContext.Provider value={{ locale, setLocale, t, interpolate }}>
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
