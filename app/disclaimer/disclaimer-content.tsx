// Filename: app/disclaimer/disclaimer-content.tsx
// Version: v0.13.24

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, AlertTriangle, Info, ShieldCheck, ExternalLink } from 'lucide-react';

export function DisclaimerContent() {
  const { t } = useTranslation();

  return (
    <div id="disclaimer-page" className="max-w-3xl mx-auto px-4">
      <Link
        href="/"
        className="flex items-center gap-2 text-sm sm:text-base text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white mb-6 sm:mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('nav.disclaimer')}
      </Link>

      <h1
        id="disclaimer-title"
        className="text-2xl sm:text-3xl font-bold mb-2 text-zinc-900 dark:text-white"
      >
        {t('disclaimer.title')}
      </h1>
      <p
        id="disclaimer-subtitle"
        className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mb-6 sm:mb-8"
      >
        {t('disclaimer.subtitle')}
      </p>

      <div id="disclaimer-sections" className="space-y-6 sm:space-y-8">
        <section
          id="disclaimer-accuracy"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 sm:mb-3 text-zinc-900 dark:text-white">
                {t('disclaimer.accuracy.title')}
              </h2>
              <div className="text-zinc-500 dark:text-zinc-400 space-y-2 sm:space-y-3 text-xs sm:text-sm">
                <p>{t('disclaimer.accuracy.1')}</p>
                <p>{t('disclaimer.accuracy.2')}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="disclaimer-third-party"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Info className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 sm:mb-3 text-zinc-900 dark:text-white">
                {t('disclaimer.thirdParty.title')}
              </h2>
              <div className="text-zinc-500 dark:text-zinc-400 space-y-2 sm:space-y-3 text-xs sm:text-sm">
                <p>{t('disclaimer.thirdParty.1')}</p>
                <p>{t('disclaimer.thirdParty.2')}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="disclaimer-usage"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 sm:mb-3 text-zinc-900 dark:text-white">
                {t('disclaimer.usage.title')}
              </h2>
              <div className="text-zinc-500 dark:text-zinc-400 space-y-2 sm:space-y-3 text-xs sm:text-sm">
                <p>{t('disclaimer.usage.1')}</p>
                <p>{t('disclaimer.usage.2')}</p>
                <p>{t('disclaimer.usage.3')}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="disclaimer-links"
          className="bg-white dark:bg-zinc-900/50 rounded-xl sm:rounded-xl p-4 sm:p-6 border border-zinc-200 dark:border-white/10"
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-brand-500/20 rounded-lg flex items-center justify-center">
              <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-semibold mb-2 sm:mb-3 text-zinc-900 dark:text-white">
                {t('disclaimer.links.title')}
              </h2>
              <div className="text-zinc-500 dark:text-zinc-400 space-y-2 sm:space-y-3 text-xs sm:text-sm">
                <p>{t('disclaimer.links.1')}</p>
              </div>
            </div>
          </div>
        </section>

        <div id="disclaimer-footer" className="text-center py-3 sm:py-4">
          <p className="text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm">
            {t('disclaimer.lastUpdated')}
          </p>
        </div>
      </div>
    </div>
  );
}
