// Filename: components/language-switcher.tsx
// Version: v0.13.18

'use client';

import { useTranslation } from '@/context/translation-context';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation();

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:hover:text-white"
        aria-label="Switch language"
      >
        <Globe className="h-4 w-4" />
        <span className="text-xs">{locale === 'en' ? t('lang.en') : t('lang.zh')}</span>
      </button>
      <div className="absolute right-0 top-full z-50 mt-2 hidden overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-xl group-hover:block">
        <button
          onClick={() => setLocale('en')}
          className={`flex w-full items-center px-4 py-2 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
            locale === 'en' ? 'text-brand-600 dark:text-brand-400' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          {t('lang.en')}
        </button>
        <button
          onClick={() => setLocale('zh-CN')}
          className={`flex w-full items-center px-4 py-2 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
            locale === 'zh-CN' ? 'text-brand-600 dark:text-brand-400' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          {t('lang.zh')}
        </button>
      </div>
    </div>
  );
}
