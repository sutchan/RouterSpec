// Filename: app/lib/compare-link.ts
// Version: v0.13.41

import { MAX_COMPARE_COUNT } from '@/lib/constants';

// 对比入口与分享链接共用同一套 URL 规则；ID 只允许安全字符，避免拼出非法查询串
const SAFE_ROUTER_ID = /^[A-Za-z0-9_-]{1,64}$/;

export function buildCompareHref(ids: string[]): string {
  const safeIds = ids.filter((id) => SAFE_ROUTER_ID.test(id)).slice(0, MAX_COMPARE_COUNT);

  if (safeIds.length === 0) return '/compare';
  return `/compare?ids=${safeIds.map(encodeURIComponent).join(',')}`;
}
