// Filename: app/routers/routers-content.tsx
// Version: v0.11.0

'use client';

import { useState, useEffect, useMemo, useCallback, useDeferredValue, useTransition } from 'react';
import { routers, brands, wifiStandards } from '@/lib/data';
import type { RouterSpec, SortOption } from '@/lib/types/router';
import { SearchFilters } from '@/components/search-filters';
import { RouterGrid } from '@/components/router-grid';
import { Pagination } from '@/components/pagination';
import { QuickViewModal } from '@/components/quick-view-modal';
import { useTranslation } from '@/context/translation-context';
import { ROUTER_LIST_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '@/lib/constants';
import Link from 'next/link';

export function RoutersContent() {
  const { t, interpolate } = useTranslation();
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedRouter, setSelectedRouter] = useState<RouterSpec | null>(null);

  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const timer = setTimeout(() => {
      startTransition(() => {
        setSearchQuery(searchInput);
      });
      setCurrentPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const sortedRouters = useMemo(() => {
    const searchLower = deferredSearchQuery.toLowerCase();
    const hasSearch = deferredSearchQuery.length > 0;
    const hasBrand = Boolean(selectedBrand);
    const hasStandard = Boolean(selectedStandard);

    let result = routers;

    if (hasSearch || hasBrand || hasStandard) {
      result = routers.filter((router) => {
        if (hasBrand && router.brand !== selectedBrand) return false;
        if (hasStandard && router.wifi_standard !== selectedStandard) return false;
        if (hasSearch) {
          return (
            router.model.toLowerCase().includes(searchLower) ||
            router.brand.toLowerCase().includes(searchLower)
          );
        }
        return true;
      });
    }

    return [...result].sort((a, b) => {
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
  }, [deferredSearchQuery, selectedBrand, selectedStandard, sortBy, sortOrder]);

  const getPrice = (p: string) => {
    const match = p.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  };

  const totalPages = Math.ceil(sortedRouters.length / ROUTER_LIST_PAGE_SIZE);
  const paginatedRouters = sortedRouters.slice(
    (currentPage - 1) * ROUTER_LIST_PAGE_SIZE,
    currentPage * ROUTER_LIST_PAGE_SIZE
  );

  const toggleSort = useCallback((option: SortOption) => {
    setCurrentPage(1);
    if (sortBy === option) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(option);
      setSortOrder('desc');
    }
  }, [sortBy, sortOrder]);

  const clearFilters = useCallback(() => {
    setSelectedBrand(null);
    setSelectedStandard(null);
    setSearchInput('');
    startTransition(() => {
      setSearchQuery('');
    });
    setCurrentPage(1);
  }, []);

  const handleBrandChange = useCallback((val: string | null) => {
    setSelectedBrand(val);
    setCurrentPage(1);
  }, []);

  const handleStandardChange = useCallback((val: string | null) => {
    setSelectedStandard(val);
    setCurrentPage(1);
  }, []);

  const hasActiveFilters = Boolean(selectedBrand || selectedStandard || searchQuery);

  return (
    <div id="routers-list-page" className="page-slide-up-fade">
      {/* Breadcrumb */}
      <nav id="routers-breadcrumb" aria-label="Breadcrumb" className="mb-6 flex items-center text-sm text-zinc-500 sm:mb-8">
        <ol className="flex items-center gap-2">
          <li><Link href="/" className="transition-colors hover:text-zinc-900 dark:hover:text-white">{t('nav.home')}</Link></li>
          <li aria-hidden="true" className="text-zinc-400">/</li>
          <li className="font-medium text-zinc-700 dark:text-zinc-300" aria-current="page">{t('list.title')}</li>
        </ol>
      </nav>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
          {t('list.title')}
        </h1>
        <p className="text-sm text-zinc-500">
          {interpolate(t('list.subtitle'), { count: sortedRouters.length })}
        </p>
      </div>

      <SearchFilters
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        selectedBrand={selectedBrand}
        onBrandChange={handleBrandChange}
        selectedStandard={selectedStandard}
        onStandardChange={handleStandardChange}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortChange={toggleSort}
        brands={brands}
        wifiStandards={wifiStandards}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <div className="mt-6 mb-4 flex items-center justify-between text-sm text-zinc-500 sm:mt-8">
        <p>{interpolate(t('list.showingResults'), {
          start: (currentPage - 1) * ROUTER_LIST_PAGE_SIZE + 1,
          end: Math.min(currentPage * ROUTER_LIST_PAGE_SIZE, sortedRouters.length),
          total: sortedRouters.length,
        })}</p>
      </div>

      <RouterGrid
        routers={paginatedRouters}
        onQuickView={setSelectedRouter}
        onClearFilters={clearFilters}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {selectedRouter && (
        <QuickViewModal
          router={selectedRouter}
          onClose={() => setSelectedRouter(null)}
        />
      )}
    </div>
  );
}
