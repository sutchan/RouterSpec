// Filename: app/routers/page.tsx
// Version: v0.6.0

'use client';

import { useState, useEffect, useMemo } from 'react';
import { routers, brands, wifiStandards } from '@/lib/data';
import type { RouterSpec, SortOption } from '@/lib/types/router';
import { RouterCard } from '@/components/router-card';
import { QuickViewModal } from '@/components/quick-view-modal';
import { FilterDropdown } from '@/components/filter-dropdown';
import { SortDropdown, type SortOrder } from '@/components/sort-dropdown';
import { useTranslation } from '@/context/translation-context';
import { Search, Filter, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ROUTER_LIST_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '@/lib/constants';

export default function RoutersPage() {
  const { t } = useTranslation();
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedRouter, setSelectedRouter] = useState<RouterSpec | null>(null);

  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput);
      setCurrentPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const filteredRouters = useMemo(() => {
    return routers.filter((router) => {
      const matchesSearch =
        router.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        router.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = selectedBrand ? router.brand === selectedBrand : true;
      const matchesStandard = selectedStandard ? router.wifi_standard === selectedStandard : true;
      return matchesSearch && matchesBrand && matchesStandard;
    });
  }, [searchQuery, selectedBrand, selectedStandard]);

  const sortedRouters = useMemo(() => {
    return [...filteredRouters].sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'date':
          comparison = parseInt(a.release_date) - parseInt(b.release_date);
          break;
        case 'price':
          comparison = getPrice(a.price_range) - getPrice(b.price_range);
          break;
        case 'model':
          comparison = a.model.localeCompare(b.model);
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [filteredRouters, sortBy, sortOrder]);

  const getPrice = (p: string) => {
    const match = p.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  };

  const totalPages = Math.ceil(sortedRouters.length / ROUTER_LIST_PAGE_SIZE);
  const paginatedRouters = sortedRouters.slice(
    (currentPage - 1) * ROUTER_LIST_PAGE_SIZE,
    currentPage * ROUTER_LIST_PAGE_SIZE
  );

  const toggleSort = (option: SortOption) => {
    setCurrentPage(1);
    if (sortBy === option) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(option);
      setSortOrder('desc');
    }
  };

  const clearFilters = () => {
    setSelectedBrand(null);
    setSelectedStandard(null);
    setSearchInput('');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleBrandChange = (val: string | null) => {
    setSelectedBrand(val);
    setCurrentPage(1);
  };

  const handleStandardChange = (val: string | null) => {
    setSelectedStandard(val);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-white">{t('list.title')}</h1>

          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder={t('list.search')}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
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
              onChange={handleBrandChange}
              searchable={true}
              allLabel={t('list.allBrands')}
            />

            <div className="h-6 w-px bg-zinc-800 hidden lg:block" />

            <div className="flex flex-wrap gap-2">
              {wifiStandards.map((std) => (
                <button
                  key={std}
                  onClick={() => handleStandardChange(selectedStandard === std ? null : std)}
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

            {(selectedBrand || selectedStandard || searchQuery) && (
              <button
                onClick={clearFilters}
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
              onSortChange={(option) => toggleSort(option)}
            />
          </div>
        </div>
      </div>

      {paginatedRouters.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedRouters.map((router) => (
              <RouterCard
                key={router.id}
                router={router}
                onQuickView={(r) => setSelectedRouter(r)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <span className="text-sm text-zinc-400">
                {t('list.page')} <span className="font-medium text-white">{currentPage}</span> {t('list.of')} <span className="font-medium text-white">{totalPages}</span> {t('list.totalPages')}
              </span>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/20 text-center">
          <Search className="mb-4 h-8 w-8 text-zinc-600" />
          <h3 className="text-lg font-medium text-zinc-400">{t('list.noResults')}</h3>
          <p className="text-sm text-zinc-600">{t('list.noResultsHint')}</p>
          <button
            onClick={clearFilters}
            className="mt-4 text-sm text-emerald-500 hover:underline"
          >
            {t('list.clearAll')}
          </button>
        </div>
      )}

      {selectedRouter && (
        <QuickViewModal
          router={selectedRouter}
          onClose={() => setSelectedRouter(null)}
        />
      )}
    </div>
  );
}
