// Filename: app/compare/compare-breadcrumb.tsx
// Version: v0.13.25

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';

interface CompareBreadcrumbProps {
  id: string;
  className?: string;
}

// 对比页空态与有数据态共用同一面包屑，避免两处 JSX 漂移
export function CompareBreadcrumb({ id, className = '' }: CompareBreadcrumbProps) {
  const { t } = useTranslation();

  return (
    <nav id={id} aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center gap-1.5 text-xs sm:gap-2 sm:text-sm text-zinc-500 dark:text-zinc-400">
        <li>
          <Link href="/" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            {t('nav.home')}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-zinc-600 dark:text-zinc-300" aria-current="page">
          {t('compare.title')}
        </li>
      </ol>
    </nav>
  );
}
