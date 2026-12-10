// Filename: app/components/pagination.tsx
// Version: v0.13.47

'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { getPaginationItems } from '@/lib/pagination-items';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const stepButtonClass =
  'inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-600 transition-colors hover:border-brand-300 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-zinc-200 disabled:hover:text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-500 dark:hover:text-brand-300 dark:disabled:hover:border-zinc-700 dark:disabled:hover:text-zinc-300';

const pageButtonBase =
  'inline-flex h-11 min-w-11 items-center justify-center rounded-lg border px-2 text-sm font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2';

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const { t } = useTranslation();

  if (totalPages <= 1) return null;

  const items = getPaginationItems(currentPage, totalPages);

  return (
    <nav
      id="pagination"
      className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-5"
      aria-label={t('list.page')}
    >
      <div id="pagination-controls" className="order-2 flex items-center gap-2 sm:order-1">
        <button
          type="button"
          id="prev-page-btn"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className={stepButtonClass}
          aria-label={t('list.prevPage')}
        >
          <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{t('list.prevPage')}</span>
        </button>

        <div id="pagination-pages" className="hidden items-center gap-1 sm:flex">
          {items.map((item) => {
            if (typeof item !== 'number') {
              return (
                <span
                  key={item}
                  id={`pagination-${item}`}
                  aria-hidden="true"
                  className="flex h-9 min-w-5 items-center justify-center text-sm text-zinc-400 dark:text-zinc-500"
                >
                  …
                </span>
              );
            }

            const isActive = item === currentPage;
            return (
              <button
                type="button"
                key={item}
                id={`pagination-page-${item}`}
                onClick={() => onPageChange(item)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`${t('list.page')} ${item}`}
                className={`${pageButtonBase} ${
                  isActive
                    ? 'border-brand-500 bg-brand-500 text-white shadow-sm shadow-brand-500/25'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-brand-300 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-500 dark:hover:text-brand-300'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          id="next-page-btn"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className={stepButtonClass}
          aria-label={t('list.nextPage')}
        >
          <span className="hidden sm:inline">{t('list.nextPage')}</span>
          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      <p
        id="pagination-info"
        aria-live="polite"
        className="order-1 text-xs text-zinc-500 sm:order-2 sm:text-sm dark:text-zinc-400"
      >
        {t('list.page')}{' '}
        <span
          id="current-page"
          className="font-semibold tabular-nums text-zinc-900 dark:text-white"
        >
          {currentPage}
        </span>{' '}
        {t('list.of')}{' '}
        <span id="total-pages" className="font-semibold tabular-nums text-zinc-900 dark:text-white">
          {totalPages}
        </span>{' '}
        {t('list.totalPages')}
      </p>
    </nav>
  );
}
