// Filename: app/components/spec-rows.tsx
// Version: v0.13.25

import type { ReactNode } from 'react';
import type { RouterSpec } from '@/lib/types/router';

export interface SpecRowData {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}

// 桌面表格与移动卡片共用同一份行定义，新增规格字段只需改这里
export function getSpecRows(
  router: RouterSpec,
  t: (key: string) => string,
): SpecRowData[] {
  return [
    { label: t('spec.brand'), value: router.brand_zh },
    { label: t('spec.model'), value: router.name },
    { label: t('spec.priceRange'), value: router.price_range },
    { label: t('spec.releaseYear'), value: router.release_date },
    { label: t('spec.wifiStandard'), value: router.wifi_standard, highlight: true },
    { label: t('spec.wirelessSpeed'), value: router.wireless_speed },
    { label: t('spec.cpu'), value: router.cpu },
    { label: t('spec.chipset'), value: router.chipset },
    { label: t('spec.ram'), value: router.ram },
    { label: t('spec.flash'), value: router.flash },
    { label: t('spec.ports'), value: router.ports },
    { label: t('spec.antennas'), value: router.antennas },
    { label: t('spec.protocols'), value: <TagList items={router.protocols} /> },
    { label: t('spec.dimensions'), value: router.dimensions },
    { label: t('spec.weight'), value: router.weight },
    { label: t('spec.features'), value: <TagList items={router.features} /> },
  ];
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 sm:py-1 dark:bg-zinc-800 dark:text-zinc-300"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
