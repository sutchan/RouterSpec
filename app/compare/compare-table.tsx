// Filename: app/compare/compare-table.tsx
// Version: v0.13.56

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { getRouterImage, isBrandLogoFallback } from '@/lib/router-images';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import type { RouterSpec } from '@/lib/types/router';
import { CompareRow } from './compare-row';

interface CompareTableProps {
  routers: RouterSpec[];
  onRemove: (id: string) => void;
}

// 对比表格独立承载列头与全部规格行，降低 CompareContent 的渲染职责
export function CompareTable({ routers, onRemove }: CompareTableProps) {
  const { t, locale } = useTranslation();
  const { showModelImage } = useSettings();

  return (
    <div id="compare-table-container" className="overflow-x-auto pb-4 sm:pb-6">
      <table
        id="compare-table"
        className="w-full min-w-[700px] border-collapse text-left sm:min-w-[800px]"
      >
        <thead>
          <tr>
            <th className="w-36 bg-zinc-100 p-3 sm:w-48 sm:p-4 dark:bg-zinc-950"></th>
            {routers.map((router) => {
              const imageSrc = showModelImage
                ? getRouterImage(router.id, router.brand)
                : '/images/placeholder-router.svg';
              const isLogoFallback = showModelImage && isBrandLogoFallback(router.id, router.brand);
              const displayName = getRouterDisplayName(router, locale);
              const descriptor = getRouterDescriptor(router, locale);
              const accessibleName = descriptor ? `${displayName}，${descriptor}` : displayName;

              return (
                <th key={router.id} className="min-w-[180px] p-3 align-top sm:min-w-[240px] sm:p-4">
                  <div className="relative space-y-2 sm:space-y-3">
                    <button
                      type="button"
                      id={`compare-remove-${router.id}`}
                      onClick={() => onRemove(router.id)}
                      aria-label={`${t('card.removeFromCompare')}: ${displayName}`}
                      className="absolute -top-1 -right-1 z-10 rounded-full bg-zinc-200 p-1 text-zinc-500 hover:bg-red-500 hover:text-white sm:-right-2 sm:-top-2 dark:bg-zinc-800 dark:text-zinc-400"
                    >
                      <X className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                    </button>
                    <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-lg border border-zinc-200 bg-white sm:rounded-xl dark:border-zinc-700">
                      <div className="relative flex aspect-[4/3] w-full items-center justify-center">
                        <div
                          className={
                            isLogoFallback ? 'relative h-[30%] w-[30%]' : 'relative h-full w-full'
                          }
                        >
                          <Image
                            id={`compare-product-image-${router.id}`}
                            src={imageSrc}
                            alt={accessibleName}
                            fill
                            sizes="(max-width: 640px) 180px, 220px"
                            className={isLogoFallback ? 'object-contain' : 'object-contain p-2'}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-zinc-500 dark:text-zinc-500">
                        {locale === 'en' ? router.brand : router.brand_zh}
                      </div>
                      <Link
                        id={`compare-product-name-${router.id}`}
                        href={`/routers/${router.id}`}
                        className="text-sm font-bold text-zinc-900 hover:text-brand-600 sm:text-base dark:text-white dark:hover:text-brand-400"
                      >
                        {router.model}
                      </Link>
                      {descriptor && (
                        <div className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                          {descriptor}
                        </div>
                      )}
                      <div className="mt-1 text-xs text-brand-600 sm:text-sm dark:text-brand-500">
                        {router.price_range}
                      </div>
                    </div>
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          <CompareRow
            label={t('spec.wifiStandard')}
            data={routers}
            field="wifi_standard"
            highlight
            index={0}
          />
          <CompareRow
            label={t('spec.wirelessSpeed')}
            data={routers}
            field="wireless_speed"
            index={1}
          />
          <CompareRow label={t('spec.cpu')} data={routers} field="cpu" index={2} />
          <CompareRow label={t('spec.ram')} data={routers} field="ram" index={3} />
          <CompareRow label={t('spec.flash')} data={routers} field="flash" index={4} />
          <CompareRow label={t('spec.chipset')} data={routers} field="chipset" index={5} />
          <CompareRow label={t('spec.ports')} data={routers} field="ports" index={6} />
          <CompareRow label={t('spec.antennas')} data={routers} field="antennas" index={7} />
          <CompareRow label={t('spec.dimensions')} data={routers} field="dimensions" index={8} />
          <CompareRow label={t('spec.weight')} data={routers} field="weight" index={9} />
          <CompareRow
            label={t('spec.releaseYear')}
            data={routers}
            field="release_date"
            index={10}
          />
          <TagRow
            label={t('spec.protocols')}
            items={(router) => router.protocols}
            routers={routers}
          />
          <TagRow
            label={t('spec.features')}
            items={(router) => router.features}
            routers={routers}
          />
        </tbody>
      </table>
    </div>
  );
}

function TagRow({
  label,
  items,
  routers,
}: {
  label: string;
  items: (router: RouterSpec) => string[];
  routers: RouterSpec[];
}) {
  return (
    <tr>
      <th
        scope="row"
        className="bg-zinc-100/50 p-3 text-xs font-medium text-zinc-600 sm:p-4 sm:text-sm dark:bg-zinc-900/30 dark:text-zinc-400"
      >
        {label}
      </th>
      {routers.map((router) => (
        <td key={router.id} className="p-3 align-top sm:p-4">
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {items(router).map((item, itemIndex) => (
              <span
                key={`${item}-${itemIndex}`}
                className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>
        </td>
      ))}
    </tr>
  );
}
