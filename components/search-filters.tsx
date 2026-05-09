// Filename: components/search-filters.tsx
// Version: v0.8.0

'use client';

import type { RouterSpec, SortOption, SortOrder } from '@/lib/types/router';
import { FilterDropdown } from '@/components/filter-dropdown';
import { SortDropdown } from '@/components/sort-dropdown';
import { useTranslation } from '@/context/translation-context';
import { Search, Filter, X } from 'lucide-react';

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
    <div id="search-filters-container" className="flex flex-col gap-4 sm:gap-6">
      <div id="search-header" className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
        <h1 id="page-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">{t('list.title')}</h1>

        <div id="search-input-wrapper" className="relative w-full md:w-80 lg:w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            id="search-input"
            placeholder={t('list.search')}
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-full border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 py-2 pl-10 pr-4 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            aria-label="Search routers"
          />
        </div>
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
            options={brands}
            onChange={onBrandChange}
            searchable={true}
            allLabel={t('list.allBrands')}
          />

          <div id="wifi-standard-divider" className="hidden h-5 sm:h-6 w-px bg-zinc-200 dark:bg-zinc-800 lg:block" />

          <div id="wifi-standards-filter" className="flex flex-wrap gap-1.5 sm:gap-2">
            {wifiStandards.map((std) => (
              <button
                key={std}
                id={`wifi-standard-btn-${std}`}
                onClick={() => onStandardChange(selectedStandard === std ? null : std)}
                className={`rounded-full border px-2.5 sm:px-3 py-1 text-xs sm:text-sm transition-colors ${
                  selectedStandard === std
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
                }`}
                aria-pressed={selectedStandard === std}
              >
                {std}
              </button>
            ))}
          </div>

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
