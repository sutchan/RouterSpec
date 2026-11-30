// Filename: app/compare/compare-breadcrumb.tsx
// Version: v0.13.28

'use client';

import { useTranslation } from '@/context/translation-context';
import { PageBreadcrumb } from '@/components/page-breadcrumb';

interface CompareBreadcrumbProps {
  id: string;
  className?: string;
}

// 对比页空态与有数据态共用同一面包屑，避免两处 JSX 漂移
export function CompareBreadcrumb({ id, className = '' }: CompareBreadcrumbProps) {
  const { t } = useTranslation();

  return (
    <PageBreadcrumb
      id={id}
      className={className}
      items={[{ label: t('nav.home'), href: '/' }, { label: t('compare.title') }]}
    />
  );
}
