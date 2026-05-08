// Filename: app/compare/page.tsx
// Version: v0.7.1

'use client';

import { useComparison } from '@/context/comparison-context';
import { routers } from '@/lib/data';
import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, Trash2, AlertCircle, X, Wifi } from 'lucide-react';

export const metadata = {
  title: '参数对比 - 路由器硬件参数查询与对比',
  description: '对比多款路由器的硬件参数，包括 CPU、内存、WiFi 标准、无线速率、端口配置等。',
};

export default function ComparePage() {
  const { selectedRouters, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();
  const comparisonData = routers.filter((r) => selectedRouters.includes(r.id));

  if (comparisonData.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="mb-6 rounded-full bg-zinc-900 p-6">
          <AlertCircle className="h-12 w-12 text-zinc-500" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-white">{t('compare.noSelection')}</h2>
        <p className="mb-8 text-zinc-400">{t('compare.noSelectionHint')}</p>
        <Link
          href="/routers"
          className="rounded-full bg-emerald-600 px-6 py-3 font-medium text-white transition-hover hover:bg-emerald-500"
        >
          {t('compare.browse')}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/routers"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-3xl font-bold text-white">{t('compare.title')}</h1>
        </div>
        <button
          onClick={clearComparison}
          className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-400 transition-colors hover:bg-red-500/20"
        >
          <Trash2 className="h-4 w-4" /> {t('compare.clearAll')}
        </button>
      </div>

      <div className="overflow-x-auto pb-6">
        <table className="w-full min-w-[800px] border-collapse text-left">
          <thead>
            <tr>
              <th className="w-48 bg-zinc-950 p-4"></th>
              {comparisonData.map((router) => (
                <th key={router.id} className="min-w-[240px] p-4 align-top">
                  <div className="relative space-y-3">
                    <button
                      onClick={() => removeRouter(router.id)}
                      className="absolute -right-2 -top-2 rounded-full bg-zinc-800 p-1 text-zinc-400 hover:bg-red-500 hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <div className="aspect-[4/3] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-center">
                      <Wifi className="h-12 w-12 text-zinc-700" />
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-zinc-500">{router.brand}</div>
                      <Link href={`/routers/${router.id}`} className="font-bold text-white hover:text-emerald-400">
                        {router.model}
                      </Link>
                      <div className="mt-1 text-sm text-emerald-500">{router.price_range}</div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800 border-t border-zinc-800">
            <CompareRow label={t('spec.wifiStandard')} data={comparisonData} field="wifi_standard" highlight />
            <CompareRow label={t('spec.wirelessSpeed')} data={comparisonData} field="wireless_speed" />
            <CompareRow label={t('spec.cpu')} data={comparisonData} field="cpu" />
            <CompareRow label={t('spec.ram')} data={comparisonData} field="ram" />
            <CompareRow label={t('spec.flash')} data={comparisonData} field="flash" />
            <CompareRow label={t('spec.chipset')} data={comparisonData} field="chipset" />
            <CompareRow label={t('spec.ports')} data={comparisonData} field="ports" />
            <CompareRow label={t('spec.antennas')} data={comparisonData} field="antennas" />
            <CompareRow label={t('spec.dimensions')} data={comparisonData} field="dimensions" />
            <CompareRow label={t('spec.weight')} data={comparisonData} field="weight" />
            <CompareRow label={t('spec.releaseYear')} data={comparisonData} field="release_date" />
            <tr>
              <th className="bg-zinc-900/30 p-4 text-sm font-medium text-zinc-400">{t('spec.protocols')}</th>
              {comparisonData.map((router) => (
                <td key={router.id} className="p-4 align-top">
                  <div className="flex flex-wrap gap-2">
                    {router.protocols.map((p: string) => (
                      <span key={p} className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">
                        {p}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
            <tr>
              <th className="bg-zinc-900/30 p-4 text-sm font-medium text-zinc-400">{t('spec.features')}</th>
              {comparisonData.map((router) => (
                <td key={router.id} className="p-4 align-top">
                  <div className="flex flex-wrap gap-2">
                    {router.features.map((f) => (
                      <span key={f} className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">
                        {f}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CompareRow({
  label,
  data,
  field,
  highlight = false,
}: {
  label: string;
  data: any[];
  field: string;
  highlight?: boolean;
}) {
  return (
    <tr className="hover:bg-zinc-900/30">
      <th className="bg-zinc-900/30 p-4 text-sm font-medium text-zinc-400">{label}</th>
      {data.map((router) => (
        <td
          key={router.id}
          className={`p-4 text-sm font-mono ${highlight ? 'font-bold text-emerald-400' : 'text-zinc-200'}`}
        >
          {router[field]}
        </td>
      ))}
    </tr>
  );
}
