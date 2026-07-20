// Filename: components/search-filters.tsx
// Version: v0.7.1

'use client';

import { useState } from 'react';
import { useTranslation } from '@/context/translation-context';
import { Search, X, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { WIFI_STANDARDS, ROUTER_BRANDS } from '@/lib/constants';
import { FilterDropdown } from './filter-dropdown';
import { SortDropdown } from './sort-dropdown';
import type { SortOption, SortOrder } from '@/lib/types/router';
import { Input } from '@/components/ui/input';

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
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  return (
    <div className="space-y-3">
      {/* Search Bar - Always Visible */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
        <Input
          type="text"
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('list.search')}
          className="pl-12 pr-12 py-3"
          id="search-input"
          role="searchbox"
        />
        {searchInput && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-white touch-target"
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Mobile Filter Toggle */}
      <button
        id="mobile-filter-toggle"
        onClick={() => setFiltersExpanded(!filtersExpanded)}
        className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-left dark:border-zinc-700 dark:bg-zinc-900/30 md:hidden touch-target"
      >
        <div className="flex items-center gap-3">
          <Filter className="h-5 w-5 text-zinc-500" />
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {t('list.filter')}
          </span>
          {hasActiveFilters && (
            <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
              {(selectedBrand ? 1 : 0) + (selectedStandard ? 1 : 0)}
            </span>
          )}
        </div>
        {filtersExpanded ? (
          <ChevronUp className="h-5 w-5 text-zinc-400" />
        ) : (
          <ChevronDown className="h-5 w-5 text-zinc-400" />
        )}
      </button>

      {/* Filter Controls */}
      <div
        id="filter-controls"
        className={`
          overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/30 p-4
          transition-all duration-300 ease-in-out
          md:flex md:items-center md:gap-4 md:p-4 md:border-0 md:bg-transparent md:dark:bg-transparent
          ${filtersExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 border-0 p-0 md:max-h-none md:opacity-100'}
        `}
      >
        {/* Desktop Layout */}
        <div className="hidden md:flex md:flex-1 md:flex-wrap md:items-center md:gap-3">
          <div id="filter-label" className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <Filter className="h-4 w-4" />
            <span className="font-medium">{t('list.filter')}:</span>
          </div>

          <FilterDropdown
            label={t('list.brand')}
            value={selectedBrand}
            options={['', ...ROUTER_BRANDS]}
            onChange={onBrandChange}
          />

          <FilterDropdown
            label={t('list.wifiStandard')}
            value={selectedStandard}
            options={['', ...WIFI_STANDARDS]}
            onChange={onStandardChange}
          />

          {hasActiveFilters && (
            <button
              id="clear-filters-btn"
              onClick={onClearFilters}
              className="ml-2 flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 lg:ml-4"
            >
              <X className="h-3 w-3" /> {t('list.clearFilters')}
            </button>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="flex flex-col gap-4 md:hidden">
          {/* Active Filters Summary */}
          <div className="flex flex-wrap gap-2">
            {selectedBrand && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1.5 text-sm font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
                {selectedBrand}
                <button
                  onClick={() => onBrandChange(null)}
                  className="ml-1 hover:text-brand-900 dark:hover:text-brand-300"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {selectedStandard && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                {selectedStandard}
                <button
                  onClick={() => onStandardChange(null)}
                  className="ml-1 hover:text-blue-900 dark:hover:text-blue-300"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </div>

          {/* Filter Options */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {t('list.brand')}
              </label>
              <select
                value={selectedBrand || ''}
                onChange={(e) => onBrandChange(e.target.value || null)}
                className="w-full appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/20 focus-visible:border-brand-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              >
                <option value="">All</option>
                {ROUTER_BRANDS.map((brand) => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {t('list.wifiStandard')}
              </label>
              <select
                value={selectedStandard || ''}
                onChange={(e) => onStandardChange(e.target.value || null)}
                className="w-full appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/20 focus-visible:border-brand-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              >
                <option value="">All</option>
                {WIFI_STANDARDS.map((standard) => (
                  <option key={standard} value={standard}>{standard}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              id="clear-filters-btn"
              onClick={onClearFilters}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 py-3 text-sm font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 touch-target md:hidden"
            >
              <X className="h-4 w-4" />
              {t('list.clearFilters')}
            </button>
          )}
        </div>

        {/* Divider and Sort */}
        <div id="sort-divider" className="hidden h-7 w-px bg-zinc-200 dark:bg-zinc-800 md:block" />

        {/* Sort Controls - Desktop */}
        <div id="sort-controls" className="hidden items-center gap-2 md:flex">
          <span id="sort-label" className="text-sm text-zinc-500 dark:text-zinc-500">{t('list.sort')}:</span>
          <SortDropdown
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortChange={onSortChange}
          />
        </div>
      </div>

      {/* Mobile Sort Toggle - Always Visible */}
      <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900/30 md:hidden touch-target">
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
    </div>
  );
}
