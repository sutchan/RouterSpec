// Filename: app/not-found.tsx
// Version: v0.7.1

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { Wifi, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div id="not-found-page" className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 sm:mb-8 rounded-full bg-zinc-100 dark:bg-zinc-900 p-6 sm:p-8">
        <Wifi className="h-12 w-12 sm:h-16 sm:w-16 text-zinc-400 dark:text-zinc-600" />
      </div>
      
      <h1 className="mb-3 text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
        {t('notFound.title')}
      </h1>
      
      <p className="mb-6 text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-md">
        {t('notFound.message')}
      </p>
      
      <div className="flex gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
        >
          {t('notFound.backHome')}
        </Link>
        <Link
          href="/routers"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-white transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('notFound.backToList')}
        </Link>
      </div>
    </div>
  );
}