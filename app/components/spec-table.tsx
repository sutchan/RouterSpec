// Filename: components/spec-table.tsx
// Version: v0.11.0

'use client';

import type { ReactNode } from 'react';
import type { RouterSpec } from '@/lib/types/router';
import { useTranslation } from '@/context/translation-context';

interface SpecTableProps {
  router: RouterSpec;
}

export function SpecTable({ router }: SpecTableProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-3">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <table className="w-full text-left text-sm">
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            <Row label={t('spec.brand')} value={router.brand} />
            <Row label={t('spec.model')} value={router.model} />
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
                    <span key={p} className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-1 text-xs text-zinc-600 dark:text-zinc-300">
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
                    <span key={f} className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-1 text-xs text-zinc-600 dark:text-zinc-300">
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
      <div className="md:hidden space-y-3">
        <CardRow label={t('spec.brand')} value={router.brand} />
        <CardRow label={t('spec.model')} value={router.model} />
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
                <span key={p} className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-300">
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
                <span key={f} className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-300">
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

function Row({ label, value, highlight = false }: { label: string; value: ReactNode; highlight?: boolean }) {
  return (
    <tr className="group transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
      <th className="w-1/3 px-6 py-4 font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200">{label}</th>
      <td className={`px-6 py-4 font-mono ${highlight ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-zinc-700 dark:text-zinc-200'}`}>
        {value}
      </td>
    </tr>
  );
}

function CardRow({ label, value, highlight = false }: { label: string; value: ReactNode; highlight?: boolean }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/30">
      <div className="mb-1.5 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {label}
      </div>
      <div className={`text-sm font-mono ${highlight ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-zinc-700 dark:text-zinc-200'}`}>
        {value}
      </div>
    </div>
  );
}
