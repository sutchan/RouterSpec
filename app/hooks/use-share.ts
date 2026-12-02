// Filename: app/hooks/use-share.ts
// Version: v0.13.29

'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { useTranslation } from '@/context/translation-context';
import { useToast } from '@/context/toast-context';
import { useComparison } from '@/context/comparison-context';
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import { SITE_URL } from '@/lib/site';

const SHARE_TEXT_COUNT = 3;
const COPIED_RESET_MS = 2000;

// 生成含当前对比选择的分享链接，并复制 i18n 文案到剪贴板
export function useShare() {
  const [copied, setCopied] = useState(false);
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { selectedRouters } = useComparison();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const copyToClipboard = useCallback(async (): Promise<boolean> => {
    const index = Math.floor(Math.random() * SHARE_TEXT_COUNT) + 1;
    const text = t(`share.text${index}`);
    const origin = typeof window !== 'undefined' ? window.location.origin : SITE_URL;
    const url = new URL('/compare', origin);
    const ids = selectedRouters.slice(0, MAX_COMPARE_COUNT);
    if (ids.length > 0) url.searchParams.set('ids', ids.join(','));

    try {
      await navigator.clipboard.writeText(`${text}\n${url.toString()}`);
      setCopied(true);
      showToast(t('share.copied'), 'success');
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), COPIED_RESET_MS);
      return true;
    } catch (error) {
      console.error('复制分享链接失败:', error);
      showToast(t('share.failed'), 'error');
      return false;
    }
  }, [t, showToast, selectedRouters]);

  return { copyToClipboard, copied };
}
