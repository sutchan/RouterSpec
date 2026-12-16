// Filename: app/lib/engagement/service.ts
// Version: v0.13.48

import { randomUUID } from 'node:crypto';
import { getRouterById } from '@/lib/data';
import { hashViewerId } from './identity';
import {
  appendReviewState,
  mergeEngagement,
  removeReviewState,
  summarizeReviews,
  toggleLikeState,
} from './state';
import { mutateLikesState, mutateReviewsState, readLikesState, readReviewsState } from './store';
import type {
  EngagementErrorCode,
  EngagementSnapshot,
  LikeResponse,
  ReviewListResponse,
  ReviewWriteInput,
} from './types';
import { isValidVisitorId, parseReviewInput } from './validation';

export class EngagementError extends Error {
  constructor(
    readonly code: EngagementErrorCode,
    message: string,
    readonly status: number,
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = 'EngagementError';
  }
}

/** 供 API 路由在限流前先剔除不存在的机型，避免伪造 id 刷出大量无意义限流桶 */
export function assertRouter(routerId: string): void {
  if (!getRouterById(routerId)) {
    throw new EngagementError('not_found', 'Router not found', 404);
  }
}

function requireViewerHash(routerId: string, viewerId: unknown): string {
  if (!isValidVisitorId(viewerId)) {
    throw new EngagementError('invalid_request', 'A valid viewerId is required', 400);
  }
  return hashViewerId(routerId, viewerId);
}

export async function getEngagementSnapshot(
  routerId: string,
  viewerId?: string | null,
): Promise<EngagementSnapshot> {
  assertRouter(routerId);
  const viewerHash = isValidVisitorId(viewerId) ? hashViewerId(routerId, viewerId) : undefined;
  const [likesState, reviewsState] = await Promise.all([
    readLikesState(routerId),
    readReviewsState(routerId),
  ]);
  return mergeEngagement(likesState, reviewsState, viewerHash);
}

export async function setRouterLike(
  routerId: string,
  viewerId: unknown,
  action: unknown,
): Promise<LikeResponse> {
  assertRouter(routerId);
  const viewerHash = requireViewerHash(routerId, viewerId);
  if (action !== 'like' && action !== 'unlike') {
    throw new EngagementError('invalid_request', 'action must be like or unlike', 400);
  }

  const now = new Date().toISOString();
  const state = await mutateLikesState(routerId, (current) => {
    const result = toggleLikeState(current, viewerHash, action, now);
    if (result.limitReached) {
      throw new EngagementError('rate_limited', 'Like capacity reached for this router', 429);
    }
    return result;
  });

  return {
    likes: Object.keys(state.likedBy).length,
    viewerLiked: Object.prototype.hasOwnProperty.call(state.likedBy, viewerHash),
    updatedAt: state.updatedAt,
  };
}

export async function createRouterReview(
  routerId: string,
  input: ReviewWriteInput,
): Promise<ReviewListResponse> {
  assertRouter(routerId);
  const viewerHash = requireViewerHash(routerId, input.viewerId);
  const parsed = parseReviewInput(input);
  if (!parsed) {
    throw new EngagementError('invalid_request', 'Invalid review input', 400);
  }

  const now = new Date().toISOString();
  const review = {
    id: randomUUID(),
    routerId,
    rating: parsed.rating,
    comment: parsed.comment,
    userName: parsed.userName,
    date: now.slice(0, 10),
    createdAt: now,
  };

  const state = await mutateReviewsState(routerId, (current) => {
    const result = appendReviewState(current, review, viewerHash, now);
    if (result.alreadyReviewed) {
      throw new EngagementError('already_reviewed', 'This viewer already reviewed the router', 409);
    }
    return result;
  });

  return summarizeReviews(state, viewerHash);
}

export async function deleteOwnRouterReview(
  routerId: string,
  viewerId: unknown,
): Promise<ReviewListResponse> {
  assertRouter(routerId);
  const viewerHash = requireViewerHash(routerId, viewerId);
  const now = new Date().toISOString();
  const state = await mutateReviewsState(routerId, (current) =>
    removeReviewState(current, viewerHash, now),
  );
  return summarizeReviews(state, viewerHash);
}
