// Filename: app/not-found.tsx
// Version: v0.13.56

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Home, ArrowLeft, WifiOff } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

export default function NotFound() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <div
      id="not-found-page"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div
        id="not-found-background"
        className="absolute inset-0 bg-gradient-to-br from-zinc-50 via-white to-zinc-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900"
      />

      {/* Gradient circles - Apple style */}
      <div className="absolute right-20 top-20 hidden h-64 w-64 animate-pulse rounded-full bg-brand-200/20 dark:bg-brand-700/10 blur-2xl sm:block sm:h-80 sm:w-80" />
      <div className="absolute -bottom-16 -left-16 h-72 w-72 animate-pulse rounded-full bg-blue-200/20 dark:bg-blue-700/10 blur-2xl sm:h-96 sm:w-96" />

      {/* Dot pattern watermark */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #059669 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Content */}
      <div id="not-found-content" className="page-container relative z-10 text-center">
        <div className="mx-auto w-full">
          {/* Icon */}
          <div
            id="not-found-icon"
            className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200 dark:from-brand-900/30 dark:to-brand-800/20 sm:h-28 sm:w-28"
          >
            <WifiOff className="h-12 w-12 text-brand-600 dark:text-brand-400 sm:h-14 sm:w-14" />
          </div>

          {/* Error code */}
          <div
            id="not-found-code"
            className="mb-4 text-8xl font-black tracking-tighter text-zinc-900/10 dark:text-white/10"
          >
            404
          </div>

          {/* Title */}
          <h1
            id="not-found-title"
            className="mb-4 text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl"
          >
            {t('notFound.title')}
          </h1>

          {/* Description */}
          <p
            id="not-found-description"
            className="mx-auto mb-8 max-w-xl text-base text-zinc-500 dark:text-zinc-400 sm:text-lg"
          >
            {t('notFound.message')}
          </p>

          {/* Action Buttons */}
          <div
            id="not-found-actions"
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              id="not-found-home-link"
              href="/"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 sm:w-auto"
            >
              <Home className="h-4 w-4" />
              {t('notFound.backHome')}
            </Link>
            <button
              id="not-found-back-button"
              onClick={() => {
                if (window.history.length > 1) {
                  window.history.back();
                } else {
                  router.push('/');
                }
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition-all hover:bg-zinc-50 sm:w-auto dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('notFound.backToList')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
