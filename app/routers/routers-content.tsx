// Filename: app/routers/routers-content.tsx
// Version: v0.13.47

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
import { PageBreadcrumb } from '@/components/page-breadcrumb';

const TOTAL_ROUTERS = routerSummaries.length;
const TOTAL_BRANDS = new Set(routerSummaries.map((router) => router.brand)).size;
const WIFI7_TOTAL = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 7').length;
const WIFI6_TOTAL = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 6').length;

export function RoutersContent({
  initialBrand = null,
  initialStandard = null,
  initialSearch = '',
}: {
  initialBrand?: string | null;
  initialStandard?: string | null;
  initialSearch?: string;
}) {
  const { t, interpolate, locale } = useTranslation();
  const { defaultSort, pageSize, reduceMotion } = useSettings();
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(initialBrand);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(initialStandard);
  const [selectedRouter, setSelectedRouter] = useState<RouterSummary | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>(defaultSort);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const effectivePageSize = pageSize || ROUTER_LIST_PAGE_SIZE;

  // 同路由客户端导航时同步 URL 上的品牌、标准与搜索参数
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 响应服务端传入的筛选参数
    setSelectedBrand(initialBrand);
    setSelectedStandard(initialStandard);
    setSearchInput(initialSearch);
    setSearchQuery(initialSearch);
    setCurrentPage(1);
  }, [initialBrand, initialStandard, initialSearch]);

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

  // 翻页后回到列表顶部，避免用户在页尾切换后还要手动向上滚动
  const handlePageChange = useCallback(
    (page: number) => {
      if (page === currentPage) return;
      setCurrentPage(page);
      document.getElementById('routers-list-page')?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [currentPage, reduceMotion],
  );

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
    <div id="routers-list-page" className="page-container page-slide-up-fade scroll-mt-20">
      <PageBreadcrumb
        id="routers-breadcrumb"
        items={[{ label: t('nav.home'), href: '/' }, { label: t('list.title') }]}
      />

      <div id="routers-page-header" className="mb-8 max-w-3xl">
        <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
          {t('list.title')}
        </h1>
        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {locale === 'en'
            ? `RouterSpec covers ${TOTAL_ROUTERS} routers from ${TOTAL_BRANDS} brands, including ${WIFI7_TOTAL} WiFi 7 and ${WIFI6_TOTAL} WiFi 6 models. Filter by brand, wireless standard or model, then check CPU, RAM, flash, wireless speed and 2.5G/10G ports.`
            : locale === 'zh-Hant'
              ? `RouterSpec 收錄 ${TOTAL_ROUTERS} 款路由器、${TOTAL_BRANDS} 個品牌，其中 WiFi 7 ${WIFI7_TOTAL} 款、WiFi 6 ${WIFI6_TOTAL} 款。可依品牌、無線標準與型號檢索，逐台核對 CPU、記憶體、快閃記憶體、無線速率與 2.5G/10G 連接埠。`
              : `RouterSpec 收录 ${TOTAL_ROUTERS} 款路由器、${TOTAL_BRANDS} 个品牌，其中 WiFi 7 ${WIFI7_TOTAL} 款、WiFi 6 ${WIFI6_TOTAL} 款。可按品牌、无线标准与型号检索，逐台核对 CPU、内存、闪存、无线速率与 2.5G/10G 端口。`}
        </p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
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

      {sortedRouters.length > 0 && (
        <div
          id="routers-result-meta"
          className="mt-6 mb-4 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400 sm:mt-8"
        >
          <p id="routers-result-range">
            {interpolate(t('list.showing'), {
              start: (safePage - 1) * effectivePageSize + 1,
              end: Math.min(safePage * effectivePageSize, sortedRouters.length),
              total: sortedRouters.length,
            })}
          </p>
        </div>
      )}

      <RouterGrid
        routers={paginatedRouters}
        onQuickView={setSelectedRouter}
        onClearFilters={clearFilters}
      />

      <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={handlePageChange} />

      {selectedRouter && (
        <QuickViewModal router={selectedRouter} onClose={() => setSelectedRouter(null)} />
      )}
    </div>
  );
}
