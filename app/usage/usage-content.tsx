// Filename: app/usage/usage-content.tsx
// Version: v0.7.1

'use client';

import { useTranslation } from '@/context/translation-context';
import { BookOpen, Search, ArrowRight, Filter, CheckCircle2 } from 'lucide-react';

export function UsageContent() {
  const { t } = useTranslation();

  return (
    <div id="usage-page" className="mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <div className="inline-flex mb-4 h-14 w-14 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-500/10">
          <BookOpen className="h-7 w-7 text-blue-600 dark:text-blue-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
          {t('usage.title')}
        </h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">{t('usage.subtitle')}</p>
      </div>

      <section id="browse-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-500/10">
            <Search className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{t('usage.browse.title')}</h2>
        </div>
        <ol className="space-y-4">
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.browse.1')}</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.browse.2')}</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.browse.3')}</span>
            </div>
          </li>
        </ol>
      </section>

      <section id="compare-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-500/10">
            <ArrowRight className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{t('usage.compare.title')}</h2>
        </div>
        <ol className="space-y-4">
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.compare.1')}</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.compare.2')}</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.compare.3')}</span>
            </div>
          </li>
        </ol>
      </section>

      <section id="do-compare-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-500/10">
            <ArrowRight className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{t('usage.doCompare.title')}</h2>
        </div>
        <ol className="space-y-4">
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.doCompare.1')}</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.doCompare.2')}</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.doCompare.3')}</span>
            </div>
          </li>
        </ol>
      </section>

      <section id="clear-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-100 dark:bg-red-500/10">
            <Filter className="h-5 w-5 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{t('usage.clear.title')}</h2>
        </div>
        <ol className="space-y-4">
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.clear.1')}</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">{t('usage.clear.2')}</span>
            </div>
          </li>
        </ol>
      </section>
    </div>
  );
}