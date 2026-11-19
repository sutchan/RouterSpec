// Filename: components/spec-table.tsx
// Version: v0.13.24

'use client';

import type { ReactNode } from 'react';
import type { RouterSpec } from '@/lib/types/router';
import { useTranslation } from '@/context/translation-context';
import { Monitor, Smartphone } from 'lucide-react';
import { useState } from 'react';

interface SpecTableProps {
  router: RouterSpec;
}

export function SpecTable({ router }: SpecTableProps) {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  return (
    <div id="spec-table" className="space-y-3">
      {/* View Mode Toggle - Mobile Only */}
      <div id="spec-view-toggle" className="flex items-center justify-between md:hidden">
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {t('spec.viewMode')}
        </span>
        <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-0.5">
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors touch-target ${
              viewMode === 'table'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            {t('spec.table')}
          </button>
          <button
            onClick={() => setViewMode('card')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors touch-target ${
              viewMode === 'card'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            {t('spec.card')}
          </button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div
        id="spec-table-view"
        className="hidden md:block overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50"
      >
        <table className="w-full text-left text-sm">
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            <Row label={t('spec.brand')} value={router.brand_zh} />
            <Row label={t('spec.model')} value={router.name} />
            <Row label={t('spec.priceRange')} value={router.price_range} />
            <Row label={t('spec.releaseYear')} value={router.release_date} />
            <Row label={t('spec.wifiStandard')} value={router.wifi_standard} highlight />
            <Row label={t('spec.wirelessSpeed')} value={router.wireless_speed} />
            <Row label={t('spec.cpu')} value={router.cpu} />
            <Row label={t('spec.chipset')} value={router.chipset} />
            <Row label={t('spec.ram')} value={router.ram} />
            <Row label={t('spec.flash')} value={router.flash} />
            <Row label={t('spec.ports')} value={router.ports} />
            <Row label={t('spec.antennas')} value={router.antennas} />
            <Row
              label={t('spec.protocols')}
              value={
                <div className="flex flex-wrap gap-2">
                  {router.protocols.map((p) => (
                    <span
                      key={p}
                      className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-1 text-xs text-zinc-600 dark:text-zinc-300"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              }
            />
            <Row label={t('spec.dimensions')} value={router.dimensions} />
            <Row label={t('spec.weight')} value={router.weight} />
            <Row
              label={t('spec.features')}
              value={
                <div className="flex flex-wrap gap-2">
                  {router.features.map((f) => (
                    <span
                      key={f}
                      className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-1 text-xs text-zinc-600 dark:text-zinc-300"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              }
            />
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div id="spec-card-view" className="md:hidden space-y-3">
        <CardRow label={t('spec.brand')} value={router.brand_zh} />
        <CardRow label={t('spec.model')} value={router.name} />
        <CardRow label={t('spec.priceRange')} value={router.price_range} />
        <CardRow label={t('spec.releaseYear')} value={router.release_date} />
        <CardRow label={t('spec.wifiStandard')} value={router.wifi_standard} highlight />
        <CardRow label={t('spec.wirelessSpeed')} value={router.wireless_speed} />
        <CardRow label={t('spec.cpu')} value={router.cpu} />
        <CardRow label={t('spec.chipset')} value={router.chipset} />
        <CardRow label={t('spec.ram')} value={router.ram} />
        <CardRow label={t('spec.flash')} value={router.flash} />
        <CardRow label={t('spec.ports')} value={router.ports} />
        <CardRow label={t('spec.antennas')} value={router.antennas} />
        <CardRow
          label={t('spec.protocols')}
          value={
            <div className="flex flex-wrap gap-1.5">
              {router.protocols.map((p) => (
                <span
                  key={p}
                  className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-300"
                >
                  {p}
                </span>
              ))}
            </div>
          }
        />
        <CardRow label={t('spec.dimensions')} value={router.dimensions} />
        <CardRow label={t('spec.weight')} value={router.weight} />
        <CardRow
          label={t('spec.features')}
          value={
            <div className="flex flex-wrap gap-1.5">
              {router.features.map((f) => (
                <span
                  key={f}
                  className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-300"
                >
                  {f}
                </span>
              ))}
            </div>
          }
        />
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}) {
  return (
    <tr
      data-spec-row
      className="group transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
    >
      <th className="w-1/3 px-6 py-4 font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200">
        {label}
      </th>
      <td
        className={`px-6 py-4 font-mono ${highlight ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-zinc-700 dark:text-zinc-200'}`}
      >
        {value}
      </td>
    </tr>
  );
}

function CardRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      data-spec-card-row
      className="rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/30"
    >
      <div className="mb-1.5 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {label}
      </div>
      <div
        className={`text-sm font-mono ${highlight ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-zinc-700 dark:text-zinc-200'}`}
      >
        {value}
      </div>
    </div>
  );
}
