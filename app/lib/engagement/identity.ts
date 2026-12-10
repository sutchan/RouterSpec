// Filename: app/lib/engagement/identity.ts
// Version: v0.13.48

import { createHash } from 'node:crypto';

/**
 * 服务端只保存匿名标识的哈希，并把 routerId 一起纳入摘要，
 * 避免同一浏览器在不同机型之间被直接关联。
 */
export function hashViewerId(routerId: string, viewerId: string): string {
  return createHash('sha256')
    .update(`routerspec:engagement:${routerId}:${viewerId}`)
    .digest('hex')
    .slice(0, 32);
}
