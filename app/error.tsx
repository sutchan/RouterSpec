// Filename: app/error.tsx
// Version: v0.13.27

'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/context/translation-context';

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// App Router 路由段级错误边界：捕获服务端组件与页面渲染错误并提供恢复入口
export default function RouteError({ error, reset }: RouteErrorProps) {
  const { t } = useTranslation();

  useEffect(() => {
    console.error('[RouterSpec route error]', error);
  }, [error]);

  return (
    <main
      id="route-error-page"
      className="page-container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center"
    >
      <AlertTriangle className="h-12 w-12 text-red-500" aria-hidden="true" />
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">{t('error.title')}</h1>
      <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        {error.message || t('error.message')}
      </p>
      <Button id="route-error-retry" onClick={reset}>
        <RefreshCw className="h-4 w-4" />
        {t('error.retry')}
      </Button>
    </main>
  );
}
