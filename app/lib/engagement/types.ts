// Filename: app/lib/engagement/types.ts
// Version: v0.13.48

import type { Review } from '@/lib/types/router';

export const ENGAGEMENT_VERSION = 1;
export const MAX_LIKERS_PER_ROUTER = 20_000;
export const MAX_REVIEWS_PER_ROUTER = 50;
export const MAX_REVIEWERS_PER_ROUTER = 20_000;
export const MAX_REVIEW_USERNAME = 50;
export const MAX_REVIEW_COMMENT = 1000;
export const MIN_VISITOR_ID_LENGTH = 16;
export const MAX_VISITOR_ID_LENGTH = 64;

export type LikeAction = 'like' | 'unlike';

export interface RouterLikesState {
  version: 1;
  routerId: string;
  /** visitorHash -> 点赞时间；同一浏览器对同一机型只计一次 */
  likedBy: Record<string, string>;
  updatedAt: string;
}

export interface RouterReviewsState {
  version: 1;
  routerId: string;
  reviews: Review[];
  /** visitorHash -> reviewId；限制每个浏览器每条机型只发一条评价 */
  reviewers: Record<string, string>;
  updatedAt: string;
}

export interface EngagementSnapshot {
  routerId: string;
  likes: number;
  viewerLiked: boolean;
  viewerReviewId: string | null;
  reviews: Review[];
  reviewCount: number;
  averageRating: number | null;
  updatedAt: string;
}

export interface LikeResponse {
  likes: number;
  viewerLiked: boolean;
  updatedAt: string;
}

export interface ReviewListResponse {
  reviews: Review[];
  reviewCount: number;
  averageRating: number | null;
  viewerReviewId: string | null;
  updatedAt: string;
}

export interface ReviewInput {
  userName: string;
  rating: number;
  comment: string;
}

export interface LikeInput {
  viewerId: string;
  action: LikeAction;
}

export interface ReviewWriteInput extends ReviewInput {
  viewerId: string;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
  };
}

export type EngagementErrorCode =
  | 'not_found'
  | 'invalid_request'
  | 'payload_too_large'
  | 'already_reviewed'
  | 'rate_limited'
  | 'storage_unavailable'
  | 'internal_error';
