// Filename: app/routers/page.tsx
// Version: v0.7.1

'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { routers, brands, wifiStandards } from '@/lib/data';
import type { RouterSpec, SortOption } from '@/lib/types/router';
import { SearchFilters } from '@/components/search-filters';
import { RouterGrid } from '@/components/router-grid';
import { Pagination } from '@/components/pagination';
import { QuickViewModal } from '@/components/quick-view-modal';
import { useTranslation } from '@/context/translation-context';
import { ROUTER_LIST_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '@/lib/constants';

export default function RoutersPage() {
  const { t } = useTranslation();
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedRouter, setSelectedRouter] = useState<RouterSpec | null>(null);

  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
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
    <div className="space-y-8">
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

export const metadata = {
  title: '所有路由器 - 路由器硬件参数查询与对比',
  description: '浏览所有支持的路由器，支持按品牌和 WiFi 标准筛选，快速查看路由器参数并进行对比。',
};
