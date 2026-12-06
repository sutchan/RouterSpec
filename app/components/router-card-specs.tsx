// Filename: app/components/router-card-specs.tsx
// Version: v0.13.31

'use client';

import { useTranslation } from '@/context/translation-context';

interface RouterCardSpecsProps {
  cpu: string;
  ram: string;
  wirelessSpeed: string;
  flash: string;
}

// 卡片四宫格规格摘要：与列表卡片同文件拆分，控制单组件行数
export function RouterCardSpecs({ cpu, ram, wirelessSpeed, flash }: RouterCardSpecsProps) {
  const { t } = useTranslation();
  const cpuShort = cpu?.split('(')[0]?.trim() || '—';
  const speedShort = wirelessSpeed?.split('(')[0]?.trim() || '—';

  return (
    <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-800/25">
      <div>
        <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          {t('spec.cpu')}
        </dt>
        <dd
          className="mt-0.5 truncate font-mono text-xs text-zinc-700 dark:text-zinc-300"
          title={cpu}
        >
          {cpuShort}
        </dd>
      </div>
      <div>
        <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          {t('spec.ram')}
        </dt>
        <dd className="mt-0.5 truncate font-mono text-xs text-zinc-700 dark:text-zinc-300">
          {ram}
        </dd>
      </div>
      <div>
        <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          {t('spec.wirelessSpeed')}
        </dt>
        <dd
          className="mt-0.5 truncate font-mono text-xs text-zinc-700 dark:text-zinc-300"
          title={wirelessSpeed}
        >
          {speedShort}
        </dd>
      </div>
      <div>
        <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          {t('spec.flash')}
        </dt>
        <dd className="mt-0.5 truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          {flash || '—'}
        </dd>
      </div>
    </dl>
  );
}
