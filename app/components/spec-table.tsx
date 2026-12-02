// Filename: components/spec-table.tsx
// Version: v0.13.29

'use client';

import { useState, type ReactNode } from 'react';
import type { RouterSpec } from '@/lib/types/router';
import { useTranslation } from '@/context/translation-context';
import { Monitor, Smartphone } from 'lucide-react';
import { getSpecRows } from '@/components/spec-rows';

interface SpecTableProps {
  router: RouterSpec;
}

export function SpecTable({ router }: SpecTableProps) {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');
  const rows = getSpecRows(router, t);

  return (
    <div id="spec-table" className="space-y-3">
      {/* 视图切换：仅移动端显示 */}
      <div id="spec-view-toggle" className="flex items-center justify-between md:hidden">
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {t('spec.viewMode')}
        </span>
        <div className="flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-700 dark:bg-zinc-800">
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

      {/* 桌面表格视图 */}
      <div
        id="spec-table-view"
        className={`overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 ${
          viewMode === 'table' ? 'block' : 'hidden md:block'
        }`}
      >
        <table className="w-full text-left text-sm">
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {rows.map((row) => (
              <Row key={row.label} {...row} />
            ))}
          </tbody>
        </table>
      </div>

      {/* 移动卡片视图 */}
      <div
        id="spec-card-view"
        className={`space-y-3 md:hidden ${viewMode === 'card' ? 'block' : ''}`}
      >
        {rows.map((row) => (
          <CardRow key={row.label} {...row} />
        ))}
      </div>
    </div>
  );
}

function Row({ label, value, highlight = false }: SpecRowProps) {
  return (
    <tr
      data-spec-row
      className="group transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
    >
      <th
        scope="row"
        className="w-1/3 px-6 py-4 font-medium text-zinc-600 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-200"
      >
        {label}
      </th>
      <td
        className={`px-6 py-4 font-mono ${highlight ? 'font-bold text-brand-600 dark:text-brand-400' : 'text-zinc-700 dark:text-zinc-200'}`}
      >
        {value}
      </td>
    </tr>
  );
}

function CardRow({ label, value, highlight = false }: SpecRowProps) {
  return (
    <div
      data-spec-card-row
      className="rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/30"
    >
      <div className="mb-1.5 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {label}
      </div>
      <div
        className={`text-sm font-mono ${highlight ? 'font-bold text-brand-600 dark:text-brand-400' : 'text-zinc-700 dark:text-zinc-200'}`}
      >
        {value}
      </div>
    </div>
  );
}

interface SpecRowProps {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}
