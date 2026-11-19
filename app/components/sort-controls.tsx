// Filename: components/sort-controls.tsx
// Version: v0.13.24

'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { SortDropdown } from '@/components/sort-dropdown';
import type { SortOption, SortOrder } from '@/lib/types/router';

interface SortControlsProps {
  sortBy: SortOption;
  sortOrder: SortOrder;
  onSortChange: (option: SortOption) => void;
}

// 排序控件：桌面端为下拉，移动端为内联切换
export function SortControls({ sortBy, sortOrder, onSortChange }: SortControlsProps) {
  const { t } = useTranslation();

  return (
    <>
      {/* 分隔线与桌面排序 */}
      <div id="sort-divider" className="hidden h-7 w-px bg-zinc-200 dark:bg-zinc-800 md:block" />

      <div id="sort-controls" className="hidden items-center gap-2 md:flex">
        <span id="sort-label" className="text-sm text-zinc-500 dark:text-zinc-500">
          {t('list.sort')}:
        </span>
        <SortDropdown sortBy={sortBy} sortOrder={sortOrder} onSortChange={onSortChange} />
      </div>

      {/* 移动端排序切换 */}
      <div
        id="mobile-sort-controls"
        className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900/30 md:hidden touch-target"
      >
        <span className="text-sm text-zinc-500 dark:text-zinc-500">{t('list.sort')}:</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 capitalize">
            {t(`sort.${sortBy}`)}
          </span>
          <button
            onClick={() => onSortChange(sortBy)}
            className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 touch-target"
            aria-label="Toggle sort order"
          >
            {sortOrder === 'asc' ? (
              <ChevronUp className="h-5 w-5 text-zinc-400" />
            ) : (
              <ChevronDown className="h-5 w-5 text-zinc-400" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
