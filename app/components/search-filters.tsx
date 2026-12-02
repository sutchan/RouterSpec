// Filename: components/search-filters.tsx
// Version: v0.13.29

'use client';

import { useState } from 'react';
import { useTranslation } from '@/context/translation-context';
import { Search, X, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { brands, wifiStandards } from '@/lib/summaries';
import { FilterDropdown } from '@/components/filter-dropdown';
import { MobileFilterPanel } from '@/components/mobile-filter-panel';
import { MobileSortControl, SortControls } from '@/components/sort-controls';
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
  onClearFilters,
  hasActiveFilters,
}: SearchFiltersProps) {
  const { t } = useTranslation();
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  return (
    <div id="search-filters" className="space-y-3">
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
            aria-label={t('a11y.clearSearch')}
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Mobile：筛选开关与排序常驻同一行，避免排序被折叠面板隐藏 */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        <button
          id="mobile-filter-toggle"
          onClick={() => setFiltersExpanded(!filtersExpanded)}
          className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-left dark:border-zinc-700 dark:bg-zinc-900/30 touch-target"
          aria-expanded={filtersExpanded}
          aria-controls="filter-controls"
        >
          <div className="flex items-center gap-2.5">
            <Filter className="h-4 w-4 text-zinc-500" />
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {t('list.filter')}
            </span>
            {hasActiveFilters && (
              <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
                {(selectedBrand ? 1 : 0) + (selectedStandard ? 1 : 0)}
              </span>
            )}
          </div>
          {filtersExpanded ? (
            <ChevronUp className="h-4 w-4 text-zinc-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-zinc-400" />
          )}
        </button>

        <MobileSortControl sortBy={sortBy} sortOrder={sortOrder} onSortChange={onSortChange} />
      </div>

      {/* Filter Controls：移动端折叠面板，桌面端常驻筛选行 */}
      <div
        id="filter-controls"
        className={`
          md:flex md:items-center md:gap-4 md:border-0 md:bg-transparent md:p-0 md:dark:bg-transparent md:overflow-visible
          ${
            filtersExpanded
              ? 'block rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/30'
              : 'hidden md:flex'
          }
        `}
      >
        {/* Desktop Layout */}
        <div className="hidden md:flex md:flex-1 md:flex-wrap md:items-center md:gap-3">
          <div
            id="filter-label"
            className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400"
          >
            <Filter className="h-4 w-4" />
            <span className="font-medium">{t('list.filter')}:</span>
          </div>

          <FilterDropdown
            label={t('list.brand')}
            value={selectedBrand}
            options={['', ...brands]}
            onChange={onBrandChange}
          />

          <FilterDropdown
            label={t('list.wifiStandard')}
            value={selectedStandard}
            options={['', ...wifiStandards]}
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
        <MobileFilterPanel
          selectedBrand={selectedBrand}
          onBrandChange={onBrandChange}
          selectedStandard={selectedStandard}
          onStandardChange={onStandardChange}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={onClearFilters}
        />

        {/* Sort Controls (desktop + mobile) */}
        <SortControls sortBy={sortBy} sortOrder={sortOrder} onSortChange={onSortChange} />
      </div>
    </div>
  );
}
