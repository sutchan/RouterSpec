// Filename: components/search-filters.tsx
// Version: v0.7.1

'use client';

import { useTranslation } from '@/context/translation-context';
import { Search, X, Filter } from 'lucide-react';
import { WIFI_STANDARDS, ROUTER_BRANDS } from '@/lib/constants';
import { FilterDropdown } from './filter-dropdown';
import { SortDropdown } from './sort-dropdown';
import type { SortOption, SortOrder } from '@/lib/types/router';

interface SearchFiltersProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  selectedBrand: string | null;
  onBrandChange: (value: string | null) => void;
  selectedStandard: string | null;
  onStandardChange: (value: string | null) => void;
  sortBy: SortOption;
  sortOrder: SortOrder;
  onSortChange: (option: SortOption) => void;
  brands: string[];
  wifiStandards: string[];
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export function SearchFilters({
  searchInput,
  onSearchChange,
  selectedBrand,
  onBrandChange,
  selectedStandard,
  onStandardChange,
  sortBy,
  sortOrder,
  onSortChange,
  brands,
  wifiStandards,
  onClearFilters,
  hasActiveFilters,
}: SearchFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('list.search')}
          className="w-full appearance-none rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 py-2.5 pl-10 pr-4 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          id="search-input"
          role="searchbox"
        />
        {searchInput && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-white"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div id="filter-controls" className="flex flex-col gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/30 p-3 sm:p-4 lg:flex-row lg:items-center">
        <div id="filter-items" className="flex flex-1 flex-wrap items-center gap-2 sm:gap-3">
          <div id="filter-label" className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            <Filter className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="font-medium">{t('list.filter')}:</span>
          </div>

          <FilterDropdown
            label={t('list.brand')}
            value={selectedBrand}
            options={['', ...ROUTER_BRANDS]}
            onChange={(val) => {
              onBrandChange(val);
            }}
          />

          <FilterDropdown
            label={t('list.wifiStandard')}
            value={selectedStandard}
            options={['', ...WIFI_STANDARDS]}
            onChange={(val) => {
              onStandardChange(val);
            }}
          />

          {hasActiveFilters && (
            <button
              id="clear-filters-btn"
              onClick={onClearFilters}
              className="ml-auto flex items-center gap-1 rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 sm:px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 dark:hover:text-white lg:ml-2"
            >
              <X className="h-3 w-3" /> {t('list.clearFilters')}
            </button>
          )}
        </div>

        <div id="sort-divider" className="h-px w-full bg-zinc-200 dark:bg-zinc-800 lg:h-7 lg:w-px" />

        <div id="sort-controls" className="flex items-center gap-2">
          <span id="sort-label" className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-500">{t('list.sort')}:</span>
          <SortDropdown
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortChange={onSortChange}
          />
        </div>
      </div>
    </div>
  );
}
