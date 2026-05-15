// Filename: app/routers/routers-content.tsx
// Version: v0.7.1

'use client';

import { useState, useMemo } from 'react';
import { useTranslation } from '@/context/translation-context';
import { routers } from '@/lib/data';
import { ROUTER_LIST_PAGE_SIZE } from '@/lib/constants';
import { SearchFilters } from '@/components/search-filters';
import { RouterGrid } from '@/components/router-grid';
import { Pagination } from '@/components/pagination';
import { SortDropdown } from '@/components/sort-dropdown';

export function RoutersContent() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedWifiStandard, setSelectedWifiStandard] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'model'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredRouters = useMemo(() => {
    let result = [...routers];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (router) =>
          router.brand.toLowerCase().includes(query) ||
          router.model.toLowerCase().includes(query)
      );
    }

    if (selectedBrand) {
      result = result.filter((router) => router.brand === selectedBrand);
    }

    if (selectedWifiStandard) {
      result = result.filter((router) => router.wifi_standard === selectedWifiStandard);
    }

    result.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'date':
          comparison = (a.release_year || 0) - (b.release_year || 0);
          break;
        case 'price':
          const priceA = parseFloat(a.price_range.replace('¥', '').split('-')[0]) || 0;
          const priceB = parseFloat(b.price_range.replace('¥', '').split('-')[0]) || 0;
          comparison = priceA - priceB;
          break;
        case 'model':
          comparison = a.model.localeCompare(b.model);
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchQuery, selectedBrand, selectedWifiStandard, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredRouters.length / ROUTER_LIST_PAGE_SIZE);
  const paginatedRouters = filteredRouters.slice(
    (currentPage - 1) * ROUTER_LIST_PAGE_SIZE,
    currentPage * ROUTER_LIST_PAGE_SIZE
  );

  return (
    <div id="routers-page" className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
          {t('list.title')}
        </h1>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">
          {filteredRouters.length} {t('list.totalPages')}
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-6">
        <SearchFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedBrand={selectedBrand}
          onBrandChange={setSelectedBrand}
          selectedWifiStandard={selectedWifiStandard}
          onWifiStandardChange={setSelectedWifiStandard}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          {t('list.page')} {currentPage} {t('list.of')} {totalPages} {t('list.totalPages')}
        </div>
        <SortDropdown
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortByChange={setSortBy}
          onSortOrderChange={setSortOrder}
        />
      </div>

      <RouterGrid routers={paginatedRouters} />

      <div className="py-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}