// Filename: app/routers/routers-content.tsx
// Version: v0.13.27

'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { routerSummaries } from '@/lib/summaries';
import type { RouterSummary } from '@/lib/types/router-summary';
import type { SortOption } from '@/lib/types/router';
import { SearchFilters } from '@/components/search-filters';
import { RouterGrid } from '@/components/router-grid';
import { Pagination } from '@/components/pagination';
import { QuickViewModal } from '@/components/quick-view-modal';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { ROUTER_LIST_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '@/lib/constants';
import { filterSummaries, sortSummaries, paginate, clampPage } from '@/lib/router-query';
import Link from 'next/link';

export function RoutersContent({ initialBrand = null }: { initialBrand?: string | null }) {
  const { t, interpolate } = useTranslation();
  const { defaultSort, pageSize } = useSettings();
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(initialBrand);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedRouter, setSelectedRouter] = useState<RouterSummary | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>(defaultSort);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const effectivePageSize = pageSize || ROUTER_LIST_PAGE_SIZE;

  // 同路由客户端导航时同步 URL 上的品牌参数
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 响应服务端传入的筛选参数
    setSelectedBrand(initialBrand);
    setCurrentPage(1);
  }, [initialBrand]);

  // 设置面板变更即时生效
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 响应设置偏好变化
    setSortBy(defaultSort);
    setCurrentPage(1);
  }, [defaultSort]);

  // 每页数量变化自动回到第一页，避免页码越界导致空白列表
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 响应设置偏好变化
    setCurrentPage(1);
  }, [effectivePageSize]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput);
      setCurrentPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const filteredRouters = useMemo(
    () =>
      filterSummaries(routerSummaries, {
        search: searchQuery,
        brand: selectedBrand,
        standard: selectedStandard,
        sortBy,
        order: sortOrder,
      }),
    [searchQuery, selectedBrand, selectedStandard, sortBy, sortOrder],
  );

  const sortedRouters = useMemo(
    () => sortSummaries(filteredRouters, sortBy, sortOrder),
    [filteredRouters, sortBy, sortOrder],
  );

  const totalPages = Math.max(1, Math.ceil(sortedRouters.length / effectivePageSize));
  const safePage = clampPage(currentPage, totalPages);
  const paginatedRouters = paginate(sortedRouters, safePage, effectivePageSize);

  const toggleSort = useCallback(
    (option: SortOption) => {
      setCurrentPage(1);
      if (sortBy === option) {
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
      } else {
        setSortBy(option);
        setSortOrder('desc');
      }
    },
    [sortBy, sortOrder],
  );

  const clearFilters = useCallback(() => {
    setSelectedBrand(null);
    setSelectedStandard(null);
    setSearchInput('');
    setSearchQuery('');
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
    <div id="routers-list-page" className="page-container page-slide-up-fade">
      <nav
        id="routers-breadcrumb"
        aria-label="Breadcrumb"
        className="mb-6 flex items-center text-sm text-zinc-500 sm:mb-8"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
              {t('nav.home')}
            </Link>
          </li>
          <li aria-hidden="true" className="text-zinc-400">
            /
          </li>
          <li className="font-medium text-zinc-700 dark:text-zinc-300" aria-current="page">
            {t('list.title')}
          </li>
        </ol>
      </nav>

      <div id="routers-page-header" className="mb-8">
        <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
          {t('list.title')}
        </h1>
        <p className="text-sm text-zinc-500">
          {interpolate(t('list.resultCount'), { count: sortedRouters.length })}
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
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <div
        id="routers-result-meta"
        className="mt-6 mb-4 flex items-center justify-between text-sm text-zinc-500 sm:mt-8"
      >
        <p>
          {interpolate(t('list.showing'), {
            start: (safePage - 1) * effectivePageSize + 1,
            end: Math.min(safePage * effectivePageSize, sortedRouters.length),
            total: sortedRouters.length,
          })}
        </p>
      </div>

      <RouterGrid
        routers={paginatedRouters}
        onQuickView={setSelectedRouter}
        onClearFilters={clearFilters}
      />

      <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setCurrentPage} />

      {selectedRouter && (
        <QuickViewModal router={selectedRouter} onClose={() => setSelectedRouter(null)} />
      )}
    </div>
  );
}
