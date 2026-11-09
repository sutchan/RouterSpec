// Filename: components/mobile-filter-panel.tsx
// Version: v0.13.23

'use client';

import { X } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { WIFI_STANDARDS } from '@/lib/constants';
import { brands } from '@/lib/summaries';

interface MobileFilterPanelProps {
  selectedBrand: string | null;
  onBrandChange: (value: string | null) => void;
  selectedStandard: string | null;
  onStandardChange: (value: string | null) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

// 移动端筛选面板：品牌/标准下拉与已选条件摘要
export function MobileFilterPanel({
  selectedBrand,
  onBrandChange,
  selectedStandard,
  onStandardChange,
  hasActiveFilters,
  onClearFilters,
}: MobileFilterPanelProps) {
  const { t } = useTranslation();

  return (
    <div id="mobile-filter-panel" className="flex flex-col gap-4 md:hidden">
      {/* 已选条件摘要 */}
      <div id="mobile-active-filters" className="flex flex-wrap gap-2">
        {selectedBrand && (
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1.5 text-sm font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
            {selectedBrand}
            <button
              onClick={() => onBrandChange(null)}
              className="ml-1 hover:text-brand-900 dark:hover:text-brand-300"
              aria-label={`${t('list.clearFilters')} ${selectedBrand}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
        {selectedStandard && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            {selectedStandard}
            <button
              onClick={() => onStandardChange(null)}
              className="ml-1 hover:text-blue-900 dark:hover:text-blue-300"
              aria-label={`${t('list.clearFilters')} ${selectedStandard}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
      </div>

      {/* 筛选选项 */}
      <div id="mobile-filter-fields" className="grid grid-cols-2 gap-3">
        <div id="mobile-brand-field">
          <label className="mb-2 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {t('list.brand')}
          </label>
          <select
            value={selectedBrand || ''}
            onChange={(e) => onBrandChange(e.target.value || null)}
            className="w-full appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/20 focus-visible:border-brand-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          >
            <option value="">{t('list.all')}</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div id="mobile-standard-field">
          <label className="mb-2 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {t('list.wifiStandard')}
          </label>
          <select
            value={selectedStandard || ''}
            onChange={(e) => onStandardChange(e.target.value || null)}
            className="w-full appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/20 focus-visible:border-brand-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          >
            <option value="">{t('list.all')}</option>
            {WIFI_STANDARDS.map((standard) => (
              <option key={standard} value={standard}>
                {standard}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 清除筛选 */}
      {hasActiveFilters && (
        <button
          id="mobile-clear-filters-btn"
          onClick={onClearFilters}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 py-3 text-sm font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 touch-target md:hidden"
        >
          <X className="h-4 w-4" />
          {t('list.clearFilters')}
        </button>
      )}
    </div>
  );
}
