// Filename: components/search-filters.tsx
// Version: v0.7.1

'use client';

import { useTranslation } from '@/context/translation-context';
import { Search, X } from 'lucide-react';
import { WIFI_STANDARDS, ROUTER_BRANDS } from '@/lib/constants';
import { FilterDropdown } from './filter-dropdown';

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedBrand: string | null;
  onBrandChange: (brand: string | null) => void;
  selectedWifiStandard: string | null;
  onWifiStandardChange: (standard: string | null) => void;
}

export function SearchFilters({
  searchQuery,
  onSearchChange,
  selectedBrand,
  onBrandChange,
  selectedWifiStandard,
  onWifiStandardChange,
}: SearchFiltersProps) {
  const { t } = useTranslation();
  const hasActiveFilters = selectedBrand || selectedWifiStandard;

  const clearFilters = () => {
    onBrandChange(null);
    onWifiStandardChange(null);
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('list.search')}
          className="w-full appearance-none rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 py-2.5 pl-10 pr-4 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          id="search-input"
          role="searchbox"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-white"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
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
          value={selectedWifiStandard}
          options={['', ...WIFI_STANDARDS]}
          onChange={(val) => {
            onWifiStandardChange(val);
          }}
        />

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X className="h-4 w-4" />
            {t('list.clearFilters')}
          </button>
        )}
      </div>
    </div>
  );
}