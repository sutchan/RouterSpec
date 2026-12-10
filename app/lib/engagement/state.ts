// Filename: app/lib/engagement/state.ts
// Version: v0.13.48

import type { Review } from '@/lib/types/router';
import {
  ENGAGEMENT_VERSION,
  MAX_LIKERS_PER_ROUTER,
  MAX_REVIEWERS_PER_ROUTER,
  MAX_REVIEWS_PER_ROUTER,
  type EngagementSnapshot,
  type LikeAction,
  type ReviewListResponse,
  type RouterLikesState,
  type RouterReviewsState,
} from './types';
import { isValidIsoTimestamp, isValidVisitorHash, normalizeStoredReview } from './validation';

const EPOCH = '1970-01-01T00:00:00.000Z';

export function emptyLikesState(routerId: string): RouterLikesState {
  return { version: ENGAGEMENT_VERSION, routerId, likedBy: {}, updatedAt: EPOCH };
}

export function emptyReviewsState(routerId: string): RouterReviewsState {
  return {
    version: ENGAGEMENT_VERSION,
    routerId,
    reviews: [],
    reviewers: {},
    updatedAt: EPOCH,
  };
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function normalizeLikesState(value: unknown, routerId: string): RouterLikesState {
  const state = asRecord(value);
  const source = asRecord(state.likedBy);
  const likedBy: Record<string, string> = {};

  for (const [hash, timestamp] of Object.entries(source)) {
    if (Object.keys(likedBy).length >= MAX_LIKERS_PER_ROUTER) break;
    if (!isValidVisitorHash(hash) || !isValidIsoTimestamp(timestamp)) continue;
    likedBy[hash] = timestamp;
  }

  return {
    version: ENGAGEMENT_VERSION,
    routerId,
    likedBy,
    updatedAt: isValidIsoTimestamp(state.updatedAt) ? state.updatedAt : EPOCH,
  };
}

export function normalizeReviewsState(value: unknown, routerId: string): RouterReviewsState {
  type NormalizedReview = NonNullable<ReturnType<typeof normalizeStoredReview>>;
  const state = asRecord(value);
  const rawReviews = Array.isArray(state.reviews) ? state.reviews : [];
  const reviews = rawReviews
    .map((review) => normalizeStoredReview(review, routerId))
    .filter((review): review is NormalizedReview => review !== null)
    .sort((a, b) => {
      const left = a.createdAt ?? `${a.date}T00:00:00.000Z`;
      const right = b.createdAt ?? `${b.date}T00:00:00.000Z`;
      return right.localeCompare(left);
    })
    .slice(0, MAX_REVIEWS_PER_ROUTER);

  const activeReviewIds = new Set(reviews.map((review) => review.id));
  const source = asRecord(state.reviewers);
  const reviewers: Record<string, string> = {};

  for (const [hash, reviewId] of Object.entries(source)) {
    if (Object.keys(reviewers).length >= MAX_REVIEWERS_PER_ROUTER) break;
    if (!isValidVisitorHash(hash) || typeof reviewId !== 'string') continue;
    if (!activeReviewIds.has(reviewId)) continue;
    reviewers[hash] = reviewId;
  }

  return {
    version: ENGAGEMENT_VERSION,
    routerId,
    reviews,
    reviewers,
    updatedAt: isValidIsoTimestamp(state.updatedAt) ? state.updatedAt : EPOCH,
  };
}

export interface LikesMutation {
  state: RouterLikesState;
  changed: boolean;
  limitReached?: boolean;
}

export function toggleLikeState(
  state: RouterLikesState,
  viewerHash: string,
  action: LikeAction,
  now: string,
): LikesMutation {
  const liked = Object.prototype.hasOwnProperty.call(state.likedBy, viewerHash);

  if (action === 'like') {
    if (liked) return { state, changed: false };
    if (Object.keys(state.likedBy).length >= MAX_LIKERS_PER_ROUTER) {
      return { state, changed: false, limitReached: true };
    }
    return {
      state: {
        ...state,
        likedBy: { ...state.likedBy, [viewerHash]: now },
        updatedAt: now,
      },
      changed: true,
    };
  }

  if (!liked) return { state, changed: false };
  const likedBy = { ...state.likedBy };
  delete likedBy[viewerHash];
  return {
    state: { ...state, likedBy, updatedAt: now },
    changed: true,
  };
}

export interface ReviewMutation {
  state: RouterReviewsState;
  changed: boolean;
  alreadyReviewed?: boolean;
}

export function appendReviewState(
  state: RouterReviewsState,
  review: Review,
  viewerHash: string,
  now: string,
): ReviewMutation {
  if (state.reviewers[viewerHash]) {
    return { state, changed: false, alreadyReviewed: true };
  }

  const reviews = [review, ...state.reviews].slice(0, MAX_REVIEWS_PER_ROUTER);
  const activeReviewIds = new Set(reviews.map((item) => item.id));
  const reviewers: Record<string, string> = {};

  for (const [hash, reviewId] of Object.entries(state.reviewers)) {
    if (activeReviewIds.has(reviewId)) reviewers[hash] = reviewId;
  }
  reviewers[viewerHash] = review.id;

  return {
    state: { ...state, reviews, reviewers, updatedAt: now },
    changed: true,
  };
}

export function removeReviewState(
  state: RouterReviewsState,
  viewerHash: string,
  now: string,
): ReviewMutation {
  const reviewId = state.reviewers[viewerHash];
  if (!reviewId) return { state, changed: false };

  return {
    state: {
      ...state,
      reviews: state.reviews.filter((review) => review.id !== reviewId),
      reviewers: Object.fromEntries(
        Object.entries(state.reviewers).filter(([hash]) => hash !== viewerHash),
      ),
      updatedAt: now,
    },
    changed: true,
  };
}

export function summarizeReviews(
  state: RouterReviewsState,
  viewerHash?: string,
): ReviewListResponse {
  const reviewCount = state.reviews.length;
  const averageRating =
    reviewCount === 0
      ? null
      : Math.round(
          (state.reviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount) * 10,
        ) / 10;

  return {
    reviews: state.reviews,
    reviewCount,
    averageRating,
    viewerReviewId: viewerHash ? (state.reviewers[viewerHash] ?? null) : null,
    updatedAt: state.updatedAt,
  };
}

export function mergeEngagement(
  likesState: RouterLikesState,
  reviewsState: RouterReviewsState,
  viewerHash?: string,
): EngagementSnapshot {
  const likes = Object.keys(likesState.likedBy).length;
  const reviewSummary = summarizeReviews(reviewsState, viewerHash);

  return {
    routerId: likesState.routerId,
    likes,
    viewerLiked: viewerHash
      ? Object.prototype.hasOwnProperty.call(likesState.likedBy, viewerHash)
      : false,
    viewerReviewId: reviewSummary.viewerReviewId,
    reviews: reviewSummary.reviews,
    reviewCount: reviewSummary.reviewCount,
    averageRating: reviewSummary.averageRating,
    updatedAt:
      likesState.updatedAt > reviewsState.updatedAt ? likesState.updatedAt : reviewsState.updatedAt,
  };
}
