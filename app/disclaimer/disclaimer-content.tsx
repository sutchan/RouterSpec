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
                <span className="mt-1 shrink-0 text-emerald-600 dark