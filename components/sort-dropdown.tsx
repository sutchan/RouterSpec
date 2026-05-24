// Filename: components/sort-dropdown.tsx
// Version: v0.7.1

'use client';

import { useState, useRef } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { useClickOutside } from '@/hooks/use-click-outside';
import { useTranslation } from '@/context/translation-context';
import type { SortOption } from '@/lib/types/router';

export type { SortOption };
export type SortOrder = 'asc' | 'desc';

interface SortDropdownProps {
  sortBy: SortOption;
  sortOrder: SortOrder;
  onSortChange?: (option: SortOption) => void;
  onSortByChange?: (option: SortOption) => void;
  onSortOrderChange?: (order: SortOrder) => void;
}

export function SortDropdown({ sortBy, sortOrder, onSortChange, onSortByChange, onSortOrderChange }: SortDropdownProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setIsOpen(false));

  const getLabel = (option: SortOption) => {
    switch (option) {
      case 'date': return t('sort.date');
      case 'price': return t('sort.price');
      case 'model': return t('sort.model');
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 px-3 py-1.5 text-sm text-zinc-600 dark:text-zinc-400 transition-colors hover:border-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
      >
        <span>{getLabel(sortBy)}</span>
        <ArrowUpDown className="h-3 w-3" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-20 mt-2 w-40 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-xl animate-in fade-in zoom-in-95 duration-100">
          <div className="p-1">
            {(['date', 'price', 'model'] as SortOption[]).map((option) => (
              <button
                key={option}
                onClick={() => {
                  onSortChange?.(option);
                  onSortByChange?.(option);
                  onSortOrderChange?.(sortOrder === 'asc' ? 'desc' : 'asc');
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  sortBy === option ? 'bg-emerald-500/10 text-emerald-600 dark:bg-zinc-800 dark:text-white' : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200'
                }`}
              >
                <span>{getLabel(option)}</span>
                {sortBy === option && (
                  <span className="text-xs text-zinc-500 dark:text-zinc-500">{sortOrder === 'asc' ? t('sort.asc') : t('sort.desc')}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

