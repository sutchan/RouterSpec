// Filename: components/spec-table.tsx
// Version: v0.8.0

import { useTranslation } from '@/context/translation-context';
import type { RouterSpec } from '@/lib/types/router';

interface SpecTableProps {
  router: RouterSpec;
}

export function SpecTable({ router }: SpecTableProps) {
  const { t } = useTranslation();

  const specItems = [
    { key: 'brand', label: t('spec.brand'), value: router.brand },
    { key: 'model', label: t('spec.model'), value: router.model },
    { key: 'priceRange', label: t('spec.priceRange'), value: router.price_range },
    { key: 'releaseYear', label: t('spec.releaseYear'), value: router.release_date },
    { key: 'wifiStandard', label: t('spec.wifiStandard'), value: router.wifi_standard },
    { key: 'wirelessSpeed', label: t('spec.wirelessSpeed'), value: router.wireless_speed },
    { key: 'cpu', label: t('spec.cpu'), value: router.cpu },
    { key: 'chipset', label: t('spec.chipset'), value: router.chipset },
    { key: 'ram', label: t('spec.ram'), value: router.ram },
    { key: 'flash', label: t('spec.flash'), value: router.flash },
    { key: 'ports', label: t('spec.ports'), value: router.ports },
    { key: 'antennas', label: t('spec.antennas'), value: router.antennas },
    { key: 'protocols', label: t('spec.protocols'), value: router.protocols.join(', ') },
    { key: 'dimensions', label: t('spec.dimensions'), value: router.dimensions },
    { key: 'weight', label: t('spec.weight'), value: router.weight },
    { key: 'features', label: t('spec.features'), value: router.features.join(', ') },
  ];

  return (
    <div id="spec-table" className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
      <table className="w-full">
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {specItems.map((item) => (
            <tr key={item.key}>
              <td className="whitespace-nowrap px-4 py-3 sm:px-6 text-sm font-medium text-zinc-500 dark:text-zinc-400 w-1/3">
                {item.label}
              </td>
              <td className="px-4 py-3 sm:px-6 text-sm text-zinc-900 dark:text-white font-mono">
                {item.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}