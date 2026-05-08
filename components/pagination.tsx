// Filename: components/pagination.tsx
// Version: v0.7.1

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
    <div className="flex items-center justify-center gap-2 pt-8">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <span className="text-sm text-zinc-400">
        {t('list.page')} <span className="font-medium text-white">{currentPage}</span> {t('list.of')} <span className="font-medium text-white">{totalPages}</span> {t('list.totalPages')}
      </span>

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
