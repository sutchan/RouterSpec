// Filename: app/lib/engagement/visitor.ts
// Version: v0.13.48

import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { isValidVisitorId } from './validation';

function createViewerId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const random = Math.random().toString(36).slice(2);
  return `${Date.now().toString(36)}-${random}-${random}`;
}

/** 浏览器本地匿名标识；仅发送到服务端做哈希去重，不作为账号使用 */
export function getOrCreateViewerId(): string {
  if (typeof window === 'undefined') return '';

  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.VIEWER_ID);
    if (isValidVisitorId(stored)) return stored;
    const next = createViewerId();
    localStorage.setItem(LOCAL_STORAGE_KEYS.VIEWER_ID, next);
    return next;
  } catch {
    return createViewerId();
  }
}
