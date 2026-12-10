// Filename: app/hooks/use-router-engagement.ts
// Version: v0.13.48

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EngagementClientError,
  fetchEngagement,
  removeReview,
  submitReview,
  toggleLike,
} from '@/lib/engagement/client';
import type { EngagementSnapshot, ReviewInput, ReviewListResponse } from '@/lib/engagement/types';
import { getOrCreateViewerId } from '@/lib/engagement/visitor';

function errorCode(error: unknown): string {
  if (error instanceof EngagementClientError) return error.code;
  return 'network_error';
}

function mergeReviewResponse(
  snapshot: EngagementSnapshot,
  response: ReviewListResponse,
): EngagementSnapshot {
  return {
    ...snapshot,
    reviews: response.reviews,
    reviewCount: response.reviewCount,
    averageRating: response.averageRating,
    viewerReviewId: response.viewerReviewId,
    updatedAt: response.updatedAt,
  };
}

export function useRouterEngagement(routerId: string) {
  const [viewerId] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : getOrCreateViewerId(),
  );
  const [data, setData] = useState<EngagementSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [likePending, setLikePending] = useState(false);
  const [submitPending, setSubmitPending] = useState(false);
  const [deletePending, setDeletePending] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const runFetch = useCallback(
    async (signal?: AbortSignal) => {
      if (!viewerId) return;
      try {
        const snapshot = await fetchEngagement(routerId, viewerId, signal);
        if (!signal?.aborted && mountedRef.current) setData(snapshot);
      } catch (error) {
        if (signal?.aborted) return;
        if (mountedRef.current) setLoadError(errorCode(error));
      } finally {
        if (!signal?.aborted && mountedRef.current) setLoading(false);
      }
    },
    [routerId, viewerId],
  );

  useEffect(() => {
    if (!viewerId) return;
    const controller = new AbortController();
    fetchEngagement(routerId, viewerId, controller.signal)
      .then((snapshot) => {
        if (!controller.signal.aborted && mountedRef.current) setData(snapshot);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted && mountedRef.current) setLoadError(errorCode(error));
      })
      .finally(() => {
        if (!controller.signal.aborted && mountedRef.current) setLoading(false);
      });
    return () => controller.abort();
  }, [routerId, viewerId]);

  const retry = useCallback(() => {
    if (!viewerId) return;
    setLoading(true);
    setLoadError(null);
    void runFetch();
  }, [runFetch, viewerId]);

  const toggleRouterLike = useCallback(async () => {
    if (!viewerId || !data || likePending) return;

    const previous = data;
    const nextLiked = !data.viewerLiked;
    setActionError(null);
    setLikePending(true);
    setData({
      ...data,
      viewerLiked: nextLiked,
      likes: Math.max(0, data.likes + (nextLiked ? 1 : -1)),
    });

    try {
      const result = await toggleLike(routerId, viewerId, nextLiked ? 'like' : 'unlike');
      setData((current) =>
        current
          ? {
              ...current,
              likes: result.likes,
              viewerLiked: result.viewerLiked,
              updatedAt: result.updatedAt,
            }
          : current,
      );
    } catch (error) {
      if (mountedRef.current) {
        setData(previous);
        setActionError(errorCode(error));
      }
    } finally {
      if (mountedRef.current) setLikePending(false);
    }
  }, [data, likePending, routerId, viewerId]);

  const publishReview = useCallback(
    async (input: ReviewInput): Promise<boolean> => {
      if (!viewerId || !data || submitPending) return false;
      setActionError(null);
      setSubmitPending(true);
      try {
        const response = await submitReview(routerId, viewerId, input);
        if (mountedRef.current) {
          setData((current) => (current ? mergeReviewResponse(current, response) : current));
        }
        return true;
      } catch (error) {
        if (mountedRef.current) setActionError(errorCode(error));
        return false;
      } finally {
        if (mountedRef.current) setSubmitPending(false);
      }
    },
    [data, routerId, submitPending, viewerId],
  );

  const deleteMyReview = useCallback(async () => {
    if (!viewerId || !data?.viewerReviewId || deletePending) return;
    setActionError(null);
    setDeletePending(true);
    try {
      const response = await removeReview(routerId, viewerId);
      if (mountedRef.current) {
        setData((current) => (current ? mergeReviewResponse(current, response) : current));
      }
    } catch (error) {
      if (mountedRef.current) setActionError(errorCode(error));
    } finally {
      if (mountedRef.current) setDeletePending(false);
    }
  }, [data?.viewerReviewId, deletePending, routerId, viewerId]);

  return {
    data,
    loading,
    loadError,
    actionError,
    likePending,
    submitPending,
    deletePending,
    retry,
    toggleRouterLike,
    publishReview,
    deleteMyReview,
  };
}
