// Filename: app/disclaimer/disclaimer-content.tsx
// Version: v0.7.1

'use client';

import { useTranslation } from '@/context/translation-context';
import { Shield, FileText, ExternalLink, AlertCircle } from 'lucide-react';

export function DisclaimerContent() {
  const { t } = useTranslation();

  return (
    <div id="disclaimer-page" className="mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <div className="inline-flex mb-4 h-14 w-14 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/10">
          <Shield className="h-7 w-7 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
          {t('disclaimer.title')}
        </h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">{t('disclaimer.subtitle')}</p>
      </div>

      <section id="accuracy-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-500/10">
            <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">{t('disclaimer.accuracy.title')}</h2>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">1.</span>
                <span>{t('disclaimer.accuracy.1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">2.</span>
                <span>{t('disclaimer.accuracy.2')}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="third-party-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-500/10">
            <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">{t('disclaimer.thirdParty.title')}</h2>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">1.</span>
                <span>{t('disclaimer.thirdParty.1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">2.</span>
                <span>{t('disclaimer.thirdParty.2')}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="usage-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-500/10">
            <Shield className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">{t('disclaimer.usage.title')}</h2>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">1.</span>
                <span>{t('disclaimer.usage.1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">2.</span>
                <span>{t('disclaimer.usage.2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">3.</span>
                <span>{t('disclaimer.usage.3')}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="links-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-100 dark:bg-cyan-500/10">
            <ExternalLink className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div>
            <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">{t('disclaimer.links.title')}</h2>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400">1.</span>
                <span>{t('disclaimer.links.1')}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="text-center text-sm text-zinc-400 dark:text-zinc-500">
        {t('disclaimer.lastUpdated')}
      </div>
    </div>
  );
}
