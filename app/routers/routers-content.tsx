// Filename: app/routers/routers-content.tsx
// Version: v0.8.0

'use client';

import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from '@/context/translation-context';
import { getRouters, filterRouters, sortRouters } from '@/lib/data';
import { ROUTER_LIST_PAGE_SIZE } from '@/lib/constants';
import { SearchFilters } from '@/components/search-filters';
import { RouterGrid } from '@/components/router-grid';
import { Pagination } from '@/components/pagination';
import { SortDropdown } from '@/components/sort-dropdown';
import type { RouterSpec } from '@/lib/types/router';

export function RoutersContent() {
  const { t } = useTranslation();
  const [routers, setRouters] = useState<RouterSpec[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedWifiStandard, setSelectedWifiStandard] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'model'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function loadRouters() {
      try {
        const data = await getRouters();
        setRouters(data);
      } catch (error) {
        console.error('Failed to load routers:', error);
      } finally {
        setLoading(false);
      }
    }
    loadRouters();
  }, []);

  const filteredRouters = useMemo(() => {
    if (loading || routers.length === 0) return [];

    let result = routers;

    if (searchQuery || selectedBrand || selectedWifiStandard) {
      result = filterRouters(routers, {
        searchQuery,
        brand: selectedBrand,
        wifiStandard: selectedWifiStandard,
      });
    }

    return sortRouters(result, sortBy, sortOrder);
  }, [routers, searchQuery, selectedBrand, selectedWifiStandard, sortBy, sortOrder, loading]);

  const totalPages = Math.ceil(filteredRouters.length / ROUTER_LIST_PAGE_SIZE);
  const paginatedRouters = filteredRouters.slice(
    (currentPage - 1) * ROUTER_LIST_PAGE_SIZE,
    currentPage * ROUTER_LIST_PAGE_SIZE
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div id="routers-page" className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
          {t('list.title')}
        </h1>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">
          {filteredRouters.length} {t('list.totalItems')}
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
          {t('list.page')} {currentPage} {t('list.of')} {totalPages} {t('list.pages')}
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
