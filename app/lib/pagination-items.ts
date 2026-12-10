// Filename: app/lib/pagination-items.ts
// Version: v0.13.47

// 翻页条最多同时展示的首尾页数；超过后使用省略号，避免页数增长时撑爆容器
const PAGE_WINDOW_WITHOUT_ELLIPSIS = 7;

export type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end';

export function getPaginationItems(currentPage: number, totalPages: number): PaginationItem[] {
  if (totalPages <= 0) return [];
  if (totalPages <= PAGE_WINDOW_WITHOUT_ELLIPSIS) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const current = Math.min(Math.max(1, Math.trunc(currentPage)), totalPages);
  let start = Math.max(2, current - 1);
  let end = Math.min(totalPages - 1, current + 1);

  // 靠近首页或尾页时补足相邻页码；只隔一个空位时直接显示该页，不画省略号
  if (current <= 3) {
    start = 2;
    end = Math.max(end, 4);
  }
  if (current >= totalPages - 2) {
    end = totalPages - 1;
    start = Math.min(start, totalPages - 3);
  }
  if (start === 3) start = 2;
  if (end === totalPages - 2) end = totalPages - 1;

  const items: PaginationItem[] = [1];
  if (start > 2) items.push('ellipsis-start');
  for (let page = start; page <= end; page += 1) items.push(page);
  if (end < totalPages - 1) items.push('ellipsis-end');
  items.push(totalPages);
  return items;
}
