// Filename: components/sort-dropdown.tsx
// Refactored to use shadcn/ui DropdownMenu primitive — v0.13.16

'use client';

import { ArrowUpDown } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import type { SortOption } from '@/lib/types/router';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export type { SortOption };
export type SortOrder = 'asc' | 'desc';

interface SortDropdownProps {
  sortBy: SortOption;
  sortOrder: SortOrder;
  onSortChange?: (option: SortOption) => void;
  onSortByChange?: (option: SortOption) => void;
  onSortOrderChange?: (order: SortOrder) => void;
}

export function SortDropdown({
  sortBy,
  sortOrder,
  onSortChange,
  onSortByChange,
  onSortOrderChange,
}: SortDropdownProps) {
  const { t } = useTranslation();

  const getLabel = (option: SortOption) => {
    switch (option) {
      case 'date':
        return t('sort.date');
      case 'price':
        return t('sort.price');
      case 'model':
        return t('sort.model');
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          id="sort-dropdown-trigger"
          className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:text-white"
        >
          <span>{getLabel(sortBy)}</span>
          <ArrowUpDown className="h-3 w-3" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent id="sort-dropdown-menu" align="end">
        {(['date', 'price', 'model'] as SortOption[]).map((option) => (
          <DropdownMenuItem
            key={option}
            onSelect={() => {
              onSortChange?.(option);
              onSortByChange?.(option);
              onSortOrderChange?.(sortOrder === 'asc' ? 'desc' : 'asc');
            }}
            className={cn(
              sortBy === option &&
                'bg-brand-500/10 text-brand-700 dark:bg-zinc-800 dark:text-white',
            )}
          >
            <span>{getLabel(option)}</span>
            {sortBy === option && (
              <span className="ml-auto text-xs text-zinc-500 dark:text-zinc-500">
                {sortOrder === 'asc' ? t('sort.asc') : t('sort.desc')}
              </span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
