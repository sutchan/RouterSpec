// Filename: tests/lib/pagination-items.test.ts
// Version: v0.13.47

import { getPaginationItems } from '@/lib/pagination-items';

describe('getPaginationItems', () => {
  it('页数较少时完整展示所有页码', () => {
    expect(getPaginationItems(1, 4)).toEqual([1, 2, 3, 4]);
    expect(getPaginationItems(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('中间页保留首尾并在两侧插入省略号', () => {
    expect(getPaginationItems(8, 16)).toEqual([1, 'ellipsis-start', 7, 8, 9, 'ellipsis-end', 16]);
  });

  it('靠近首页时补足后续页码，不在左侧画省略号', () => {
    expect(getPaginationItems(1, 16)).toEqual([1, 2, 3, 4, 'ellipsis-end', 16]);
    expect(getPaginationItems(4, 8)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 8]);
  });

  it('靠近尾页时补足前序页码，不在右侧画省略号', () => {
    expect(getPaginationItems(16, 16)).toEqual([1, 'ellipsis-start', 13, 14, 15, 16]);
    expect(getPaginationItems(15, 16)).toEqual([1, 'ellipsis-start', 13, 14, 15, 16]);
  });

  it('页码超出范围时夹紧到有效区间', () => {
    expect(getPaginationItems(0, 4)).toEqual([1, 2, 3, 4]);
    expect(getPaginationItems(99, 4)).toEqual([1, 2, 3, 4]);
    expect(getPaginationItems(8, 0)).toEqual([]);
  });
});
