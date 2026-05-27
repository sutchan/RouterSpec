// Filename: components/pagination.tsx
// Version: v0.8.0

'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const { t } = useTranslation();

  if (totalPages <= 1) return null;

  return (
    <nav id="pagination" className="flex items-center justify-center gap-1" role="navigation" aria-label="Pagination">
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label={t('list.page') + ' 1'}
      >
        <ChevronsLeft className="h-4 w-4" />
      </button>
      
      <button
        id="prev-page-btn"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white disabled:opacity-50 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900 disabled:hover:text-zinc-600 dark:disabled:hover:text-zinc-400 transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      <span id="pagination-info" className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 px-2">
        {t('list.page')} <span id="current-page" className="font-medium text-zinc-900 dark:text-white">{currentPage}</span> {t('list.of')} <span id="total-pages" className="font-medium text-zinc-900 dark:text-white">{totalPages}</span> {t('list.totalPages')}
      </span>

      <button
        id="next-page-btn"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white disabled:opacity-50 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900 disabled:hover:text-zinc-600 dark:disabled:hover:text-zinc-400 transition-colors"
        aria-label="Next page"
      >
        <ChevronsRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
