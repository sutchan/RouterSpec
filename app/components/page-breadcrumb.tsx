// Filename: app/components/page-breadcrumb.tsx
// Version: v0.13.29

'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import { useTranslation } from '@/context/translation-context';

export interface PageBreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBreadcrumbProps {
  id: string;
  items: PageBreadcrumbItem[];
  className?: string;
}

// 全站统一面包屑：列表 / 详情 / 对比 / 使用说明 / 免责声明共用同一结构与间距
export function PageBreadcrumb({ id, items, className = 'mb-6 sm:mb-8' }: PageBreadcrumbProps) {
  const { t } = useTranslation();

  return (
    <nav id={id} aria-label={t('a11y.breadcrumb')} className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 sm:gap-2 sm:text-sm dark:text-zinc-400">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && (
                <li aria-hidden="true" className="text-zinc-400">
                  /
                </li>
              )}
              <li>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-zinc-900 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className={isLast ? 'font-medium text-zinc-700 dark:text-zinc-300' : undefined}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
