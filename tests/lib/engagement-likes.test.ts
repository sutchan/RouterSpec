// Filename: tests/lib/engagement-likes.test.ts
// Version: v0.13.56

import { emptyLikesState, normalizeLikesState, toggleLikeState } from '@/lib/engagement/state';
import { MAX_LIKERS_PER_ROUTER } from '@/lib/engagement/types';
import { HASH_A, HASH_B, NOW, ROUTER_ID } from './engagement-state-fixtures';

describe('engagement likes state', () => {
  it('非法点赞数据被丢弃，更新时间回退到 EPOCH', () => {
    const state = normalizeLikesState(
      {
        likedBy: {
          [HASH_A]: NOW,
          bad: NOW,
          [HASH_B]: 'not-a-date',
        },
        updatedAt: 'broken',
      },
      ROUTER_ID,
    );

    expect(state).toEqual({
      version: 1,
      routerId: ROUTER_ID,
      likedBy: { [HASH_A]: NOW },
      updatedAt: '1970-01-01T00:00:00.000Z',
    });
  });

  it('点赞、重复点赞、取消点赞与取消未点赞都是幂等的', () => {
    const empty = emptyLikesState(ROUTER_ID);

    const liked = toggleLikeState(empty, HASH_A, 'like', NOW);
    expect(liked.changed).toBe(true);
    expect(liked.state.likedBy[HASH_A]).toBe(NOW);

    const duplicate = toggleLikeState(liked.state, HASH_A, 'like', NOW);
    expect(duplicate.changed).toBe(false);
    expect(Object.keys(duplicate.state.likedBy)).toHaveLength(1);

    const unliked = toggleLikeState(liked.state, HASH_A, 'unlike', NOW);
    expect(unliked.changed).toBe(true);
    expect(unliked.state.likedBy).toEqual({});

    const absent = toggleLikeState(empty, HASH_B, 'unlike', NOW);
    expect(absent.changed).toBe(false);
  });

  it('到达点赞容量上限时拒绝新增', () => {
    const likedBy = Object.fromEntries(
      Array.from({ length: MAX_LIKERS_PER_ROUTER }, (_, index) => [
        index.toString(16).padStart(32, '0'),
        NOW,
      ]),
    );
    const result = toggleLikeState(
      { version: 1, routerId: ROUTER_ID, likedBy, updatedAt: NOW },
      HASH_A,
      'like',
      NOW,
    );

    expect(result.changed).toBe(false);
    expect(result.limitReached).toBe(true);
  });
});
