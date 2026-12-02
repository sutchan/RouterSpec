// Filename: app/components/pagination.tsx
// Version: v0.13.29

'use client';

import { ChevronLeft, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PAGE_WINDOW = 2;

// 只生成当前窗口与首尾页码，避免页数增长时全量创建 DOM 节点
function getVisiblePages(currentPage: number, totalPages: number): number[] {
  const candidates = [1, totalPages];
  for (let delta = -PAGE_WINDOW; delta <= PAGE_WINDOW; delta += 1) {
    candidates.push(currentPage + delta);
  }
  return Array.from(new Set(candidates))
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const { t } = useTranslation();

  if (totalPages <= 1) return null;

  const visiblePages = getVisiblePages(currentPage, totalPages);
  const buttonClass =
    'flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors';

  return (
    <nav
      id="pagination"
      className="flex items-center justify-center gap-1"
      role="navigation"
      aria-label={t('list.page')}
    >
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className={buttonClass}
        aria-label={`${t('list.page')} 1`}
      >
        <ChevronsLeft className="h-4 w-4" />
      </button>

      <button
        id="prev-page-btn"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className={buttonClass}
        aria-label={t('list.prevPage')}
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      <span
        id="pagination-info"
        className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 px-2"
      >
        {t('list.page')}{' '}
        <span id="current-page" className="font-medium text-zinc-900 dark:text-white">
          {currentPage}
        </span>{' '}
        {t('list.of')}{' '}
        <span id="total-pages" className="font-medium text-zinc-900 dark:text-white">
          {totalPages}
        </span>{' '}
        {t('list.totalPages')}
      </span>

      <div className="flex items-center gap-1 mx-1">
        {visiblePages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`h-1.5 rounded-full transition-all ${
                isActive
                  ? 'w-4 bg-brand-500'
                  : 'w-1.5 bg-zinc-300 dark:bg-zinc-600 hover:bg-zinc-400'
              }`}
              aria-label={`${t('list.page')} ${page}`}
              aria-current={isActive ? 'page' : undefined}
            />
          );
        })}
      </div>

      <button
        id="next-page-btn"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className={buttonClass}
        aria-label={t('list.nextPage')}
      >
        <ChevronsRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
