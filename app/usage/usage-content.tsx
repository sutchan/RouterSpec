// Filename: app/usage/usage-content.tsx
// Version: v0.13.24

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, CheckCircle, Search, BarChart2, Plus, Minus } from 'lucide-react';

export function UsageContent() {
  const { t } = useTranslation();

  return (
    <div id="usage-page" className="max-w-3xl mx-auto px-4">
      <Link
        href="/"
        className="flex items-center gap-2 text-sm sm:text-base text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white mb-6 sm:mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('nav.usage')}
      </Link>

      <h1
        id="usage-title"
        className="text-2xl sm:text-3xl font-bold mb-2 text-zinc-900 dark:text-white"
      >
        {t('usage.title')}
      </h1>
      <p
        id="usage-subtitle"
        className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mb-6 sm:mb-8"
      >
        {t('usage.subtitle')}
      </p>

      <div id="usage-sections" className="space-y-6 sm:space-y-8">
        <section
          id="usage-browse"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-brand-500/20 rounded-lg flex items-center justify-center">
              <Search className="h-4 w-4 sm:h-5 sm:w-5 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 text-zinc-900 dark:text-white">
                {t('usage.browse.title')}
              </h2>
              <ul className="text-zinc-500 dark:text-zinc-400 space-y-2 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.browse.1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.browse.2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.browse.3')}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          id="usage-compare"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 text-zinc-900 dark:text-white">
                {t('usage.compare.title')}
              </h2>
              <ul className="text-zinc-500 dark:text-zinc-400 space-y-2 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.compare.1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.compare.2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.compare.3')}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          id="usage-do-compare"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <BarChart2 className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 text-zinc-900 dark:text-white">
                {t('usage.doCompare.title')}
              </h2>
              <ul className="text-zinc-500 dark:text-zinc-400 space-y-2 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.doCompare.1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.doCompare.2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.doCompare.3')}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          id="usage-clear"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <Minus className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 text-zinc-900 dark:text-white">
                {t('usage.clear.title')}
              </h2>
              <ul className="text-zinc-500 dark:text-zinc-400 space-y-2 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.clear.1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" />
                  <span>{t('usage.clear.2')}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
