// Filename: components/search-filters.tsx
// Version: v0.7.1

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
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white">{t('list.title')}</h1>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder={t('list.search')}
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-full border border-zinc-800 bg-zinc-900/50 py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Filter className="h-4 w-4" />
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

          <div className="h-6 w-px bg-zinc-800 hidden lg:block" />

          <div className="flex flex-wrap gap-2">
            {wifiStandards.map((std) => (
              <button
                key={std}
                onClick={() => onStandardChange(selectedStandard === std ? null : std)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  selectedStandard === std
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                    : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-white'
                }`}
              >
                {std}
              </button>
            ))}
          </div>

          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="ml-auto flex items-center gap-1 rounded-full bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-700 hover:text-white lg:ml-2"
            >
              <X className="h-3 w-3" /> {t('list.clearFilters')}
            </button>
          )}
        </div>

        <div className="h-px w-full bg-zinc-800 lg:h-8 lg:w-px" />

        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">{t('list.sort')}:</span>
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
