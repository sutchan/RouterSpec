// Filename: components/pagination.tsx
// Version: v0.8.0

'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const { t } = useTranslation();

  if (totalPages <= 1) return null;

  return (
    <nav id="pagination-container" className="flex items-center justify-center gap-2 pt-6 sm:pt-8" aria-label="Pagination">
      <button
        id="prev-page-btn"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400 transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      <span id="pagination-info" className="text-xs sm:text-sm text-zinc-400 px-2">
        {t('list.page')} <span id="current-page" className="font-medium text-white">{currentPage}</span> {t('list.of')} <span id="total-pages" className="font-medium text-white">{totalPages}</span> {t('list.totalPages')}
      </span>

      <button
        id="next-page-btn"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400 transition-colors"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
    </nav>
  );
}
