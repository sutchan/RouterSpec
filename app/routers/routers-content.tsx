// Filename: app/routers/routers-content.tsx
// Version: v0.13.56

'use client';

import { useTranslation } from '@/context/translation-context';
import { SearchFilters } from '@/components/search-filters';
import { RouterGrid } from '@/components/router-grid';
import { Pagination } from '@/components/pagination';
import { QuickViewModal } from '@/components/quick-view-modal';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { useRouterListState } from './use-router-list-state';

export function RoutersContent({
  initialBrand = null,
  initialStandard = null,
  initialSearch = '',
}: {
  initialBrand?: string | null;
  initialStandard?: string | null;
  initialSearch?: string;
}) {
  const { t, interpolate } = useTranslation();
  const list = useRouterListState({ initialBrand, initialStandard, initialSearch });
  const { totals, sortedRouters, paginatedRouters, safePage, totalPages } = list;

  return (
    <div id="routers-list-page" className="page-container page-slide-up-fade scroll-mt-20">
      <PageBreadcrumb
        id="routers-breadcrumb"
        items={[{ label: t('nav.home'), href: '/' }, { label: t('list.title') }]}
      />

      <div id="routers-page-header" className="mb-8 max-w-3xl">
        <h1
          id="routers-page-title"
          className="mb-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl"
        >
          {t('list.title')}
        </h1>
        <p id="routers-page-intro" className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {interpolate(t('list.intro'), {
            routers: totals.routers,
            brands: totals.brands,
            wifi7: totals.wifi7,
            wifi6: totals.wifi6,
          })}
        </p>
        <p id="routers-total-count" className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {interpolate(t('list.resultCount'), { count: sortedRouters.length })}
        </p>
      </div>

      <SearchFilters
        searchInput={list.searchInput}
        onSearchChange={list.setSearchInput}
        selectedBrand={list.selectedBrand}
        onBrandChange={list.handleBrandChange}
        selectedStandard={list.selectedStandard}
        onStandardChange={list.handleStandardChange}
        sortBy={list.sortBy}
        sortOrder={list.sortOrder}
        onSortChange={list.toggleSort}
        onClearFilters={list.clearFilters}
        hasActiveFilters={list.hasActiveFilters}
      />

      {sortedRouters.length > 0 && (
        <div
          id="routers-result-meta"
          className="mt-6 mb-4 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400 sm:mt-8"
        >
          <p id="routers-result-range">
            {interpolate(t('list.showing'), {
              start: (safePage - 1) * list.effectivePageSize + 1,
              end: Math.min(safePage * list.effectivePageSize, sortedRouters.length),
              total: sortedRouters.length,
            })}
          </p>
        </div>
      )}

      <RouterGrid
        routers={paginatedRouters}
        onQuickView={list.setSelectedRouter}
        onClearFilters={list.clearFilters}
      />

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={list.handlePageChange}
      />

      {list.selectedRouter && (
        <QuickViewModal router={list.selectedRouter} onClose={() => list.setSelectedRouter(null)} />
      )}
    </div>
  );
}
