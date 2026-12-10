// Filename: tests/lib/engagement-state.test.ts
// Version: v0.13.48

import {
  appendReviewState,
  emptyLikesState,
  emptyReviewsState,
  mergeEngagement,
  normalizeLikesState,
  normalizeReviewsState,
  removeReviewState,
  summarizeReviews,
  toggleLikeState,
} from '@/lib/engagement/state';
import { MAX_LIKERS_PER_ROUTER, MAX_REVIEWS_PER_ROUTER } from '@/lib/engagement/types';
import type { Review } from '@/lib/types/router';

const ROUTER_ID = 'test-router';
const NOW = '2026-12-10T02:00:00.000Z';
const HASH_A = 'a'.repeat(32);
const HASH_B = 'b'.repeat(32);

function review(id: string, rating = 5, createdAt = NOW): Review {
  return {
    id,
    routerId: ROUTER_ID,
    rating,
    comment: `comment-${id}`,
    userName: `user-${id}`,
    date: createdAt.slice(0, 10),
    createdAt,
  };
}

describe('engagement state normalization', () => {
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

  it('评价按 createdAt 倒序，并清理无效评价与失效 reviewer 映射', () => {
    const state = normalizeReviewsState(
      {
        reviews: [
          review('new', 4, '2026-12-10T01:00:00.000Z'),
          { ...review('bad-router'), routerId: 'other' },
          { ...review('bad-rating'), rating: 9 },
          review('old', 5, '2026-12-09T01:00:00.000Z'),
        ],
        reviewers: {
          [HASH_A]: 'new',
          [HASH_B]: 'missing',
          invalid: 'new',
        },
      },
      ROUTER_ID,
    );

    expect(state.reviews.map((item) => item.id)).toEqual(['new', 'old']);
    expect(state.reviewers).toEqual({ [HASH_A]: 'new' });
  });
});

describe('toggleLikeState', () => {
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

describe('review mutations', () => {
  it('首次发布成功，同一访客重复发布被拒绝', () => {
    const state = emptyReviewsState(ROUTER_ID);
    const first = appendReviewState(state, review('first'), HASH_A, NOW);

    expect(first.changed).toBe(true);
    expect(first.state.reviews[0].id).toBe('first');
    expect(first.state.reviewers[HASH_A]).toBe('first');

    const duplicate = appendReviewState(first.state, review('second'), HASH_A, NOW);
    expect(duplicate.changed).toBe(false);
    expect(duplicate.alreadyReviewed).toBe(true);
  });

  it('超过 50 条时丢弃最旧评价并清理对应 reviewer', () => {
    const reviews = Array.from({ length: MAX_REVIEWS_PER_ROUTER }, (_, index) =>
      review(`r${index}`, 5, `2026-12-${String((index % 9) + 1).padStart(2, '0')}T00:00:00.000Z`),
    );
    const reviewers = Object.fromEntries(
      reviews.map((item, index) => [index.toString(16).padStart(32, '0'), item.id]),
    );
    const state = { ...emptyReviewsState(ROUTER_ID), reviews, reviewers };

    const result = appendReviewState(state, review('latest'), HASH_A, NOW);

    expect(result.state.reviews).toHaveLength(MAX_REVIEWS_PER_ROUTER);
    expect(result.state.reviews[0].id).toBe('latest');
    expect(result.state.reviews.some((item) => item.id === 'r49')).toBe(false);
    expect(result.state.reviewers['00000000000000000000000000000031']).toBeUndefined();
  });

  it('删除自己的评价；不存在的映射不产生写入', () => {
    const state = appendReviewState(
      emptyReviewsState(ROUTER_ID),
      review('mine'),
      HASH_A,
      NOW,
    ).state;
    const removed = removeReviewState(state, HASH_A, NOW);

    expect(removed.changed).toBe(true);
    expect(removed.state.reviews).toEqual([]);
    expect(removed.state.reviewers).toEqual({});

    const absent = removeReviewState(removed.state, HASH_B, NOW);
    expect(absent.changed).toBe(false);
  });
});

describe('engagement summaries', () => {
  it('平均分保留一位小数并返回访客自己的评价 ID', () => {
    const state = {
      ...emptyReviewsState(ROUTER_ID),
      reviews: [review('a', 5), review('b', 4), review('c', 4)],
      reviewers: { [HASH_A]: 'a' },
      updatedAt: NOW,
    };

    const summary = summarizeReviews(state, HASH_A);
    expect(summary.reviewCount).toBe(3);
    expect(summary.averageRating).toBe(4.3);
    expect(summary.viewerReviewId).toBe('a');
    expect(summarizeReviews(state).averageRating).toBe(4.3);
  });

  it('合并点赞与评价时使用较新的更新时间', () => {
    const likes = {
      ...emptyLikesState(ROUTER_ID),
      likedBy: { [HASH_A]: NOW, [HASH_B]: NOW },
      updatedAt: '2026-12-10T03:00:00.000Z',
    };
    const reviews = {
      ...emptyReviewsState(ROUTER_ID),
      reviews: [review('a', 5)],
      reviewers: { [HASH_A]: 'a' },
      updatedAt: NOW,
    };

    const merged = mergeEngagement(likes, reviews, HASH_A);
    expect(merged.likes).toBe(2);
    expect(merged.viewerLiked).toBe(true);
    expect(merged.viewerReviewId).toBe('a');
    expect(merged.updatedAt).toBe('2026-12-10T03:00:00.000Z');
    expect(mergeEngagement(likes, reviews).viewerLiked).toBe(false);
  });
});
