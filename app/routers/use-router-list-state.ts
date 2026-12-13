// Filename: app/routers/use-router-list-state.ts
// Version: v0.13.56

'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { routerSummaries } from '@/lib/summaries';
import type { RouterSummary } from '@/lib/types/router-summary';
import type { SortOption } from '@/lib/types/router';
import { useSettings } from '@/context/settings-context';
import { ROUTER_LIST_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '@/lib/constants';
import { filterSummaries, sortSummaries, paginate, clampPage } from '@/lib/router-query';

const TOTAL_ROUTERS = routerSummaries.length;
const TOTAL_BRANDS = new Set(routerSummaries.map((router) => router.brand)).size;
const WIFI7_TOTAL = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 7').length;
const WIFI6_TOTAL = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 6').length;

export interface RouterListInitialFilters {
  initialBrand?: string | null;
  initialStandard?: string | null;
  initialSearch?: string;
}

export function useRouterListState({
  initialBrand = null,
  initialStandard = null,
  initialSearch = '',
}: RouterListInitialFilters) {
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
    /* eslint-disable react-hooks/set-state-in-effect -- 响应服务端传入的筛选参数 */
    setSelectedBrand(initialBrand);
    setSelectedStandard(initialStandard);
    setSearchInput(initialSearch);
    setSearchQuery(initialSearch);
    setCurrentPage(1);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [initialBrand, initialStandard, initialSearch]);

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
      }),
    [searchQuery, selectedBrand, selectedStandard],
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

  const handleBrandChange = useCallback((value: string | null) => {
    setSelectedBrand(value);
    setCurrentPage(1);
  }, []);

  const handleStandardChange = useCallback((value: string | null) => {
    setSelectedStandard(value);
    setCurrentPage(1);
  }, []);

  return {
    totals: {
      routers: TOTAL_ROUTERS,
      brands: TOTAL_BRANDS,
      wifi7: WIFI7_TOTAL,
      wifi6: WIFI6_TOTAL,
    },
    searchInput,
    setSearchInput,
    searchQuery,
    selectedBrand,
    selectedStandard,
    selectedRouter,
    setSelectedRouter,
    sortBy,
    sortOrder,
    safePage,
    totalPages,
    effectivePageSize,
    sortedRouters,
    paginatedRouters,
    hasActiveFilters: Boolean(selectedBrand || selectedStandard || searchQuery),
    handlePageChange,
    toggleSort,
    clearFilters,
    handleBrandChange,
    handleStandardChange,
  };
}
