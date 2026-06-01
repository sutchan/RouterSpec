// Filename: app/not-found.tsx
// Version: v0.7.1

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { AlertCircle, Home, List } from 'lucide-react';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-6 rounded-full bg-zinc-100 dark:bg-zinc-900 p-6">
        <AlertCircle className="h-12 w-12 text-zinc-400 dark:text-zinc-500" />
      </div>
      <h2 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-white">{t('notFound.title')}</h2>
      <p className="mb-8 text-zinc-500 dark:text-zinc-400">{t('notFound.message')}</p>
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-medium text-white transition-hover hover:bg-emerald-500"
        >
          <Home className="h-4 w-4" />
          {t('notFound.backHome')}
        </Link>
        <Link
          href="/routers"
          className="flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3 font-medium text-zinc-700 dark:text-zinc-300 transition-hover hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <List className="h-4 w-4" />
          {t('notFound.backToList')}
        </Link>
      </div>
    </div>
  );
}
