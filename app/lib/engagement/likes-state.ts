// Filename: app/lib/engagement/likes-state.ts
// Version: v0.13.56

import {
  ENGAGEMENT_VERSION,
  MAX_LIKERS_PER_ROUTER,
  type LikeAction,
  type RouterLikesState,
} from './types';
import { isValidIsoTimestamp, isValidVisitorHash } from './validation';
import { asRecord, EPOCH } from './state-utils';

export function emptyLikesState(routerId: string): RouterLikesState {
  return { version: ENGAGEMENT_VERSION, routerId, likedBy: {}, updatedAt: EPOCH };
}

export function normalizeLikesState(value: unknown, routerId: string): RouterLikesState {
  const state = asRecord(value);
  const source = asRecord(state.likedBy);
  const likedBy: Record<string, string> = {};
  let count = 0;

  for (const [hash, timestamp] of Object.entries(source)) {
    if (count >= MAX_LIKERS_PER_ROUTER) break;
    if (!isValidVisitorHash(hash) || !isValidIsoTimestamp(timestamp)) continue;
    likedBy[hash] = timestamp;
    count += 1;
  }

  return {
    version: ENGAGEMENT_VERSION,
    routerId,
    likedBy,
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
  const likedCount = Object.keys(state.likedBy).length;

  if (action === 'like') {
    if (liked) return { state, changed: false };
    if (likedCount >= MAX_LIKERS_PER_ROUTER) {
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
