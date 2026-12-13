// Filename: app/lib/engagement/client.ts
// Version: v0.13.56

import type {
  ApiErrorBody,
  EngagementSnapshot,
  LikeAction,
  LikeResponse,
  ReviewInput,
  ReviewListResponse,
} from './types';

export class EngagementClientError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'EngagementClientError';
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      cache: 'no-store',
      headers: init?.body
        ? { 'Content-Type': 'application/json', ...init?.headers }
        : init?.headers,
    });
  } catch (error) {
    throw new EngagementClientError(
      'network_error',
      error instanceof Error ? error.message : 'Network request failed',
      0,
    );
  }

  if (!response.ok) {
    let body: ApiErrorBody | null = null;
    try {
      body = (await response.json()) as ApiErrorBody;
    } catch {
      // ignore malformed error bodies
    }
    throw new EngagementClientError(
      body?.error?.code ?? 'request_failed',
      body?.error?.message ?? `Request failed with status ${response.status}`,
      response.status,
    );
  }

  return (await response.json()) as T;
}

function basePath(routerId: string): string {
  return `/api/routers/${encodeURIComponent(routerId)}`;
}

export function fetchEngagement(
  routerId: string,
  viewerId: string,
  signal?: AbortSignal,
): Promise<EngagementSnapshot> {
  return request<EngagementSnapshot>(`${basePath(routerId)}/engagement`, {
    signal,
    // 访客标识走请求头，避免出现在访问日志、Referer 与分享链接中
    headers: { 'X-Viewer-Id': viewerId },
  });
}

export function toggleLike(
  routerId: string,
  viewerId: string,
  action: LikeAction,
): Promise<LikeResponse> {
  return request<LikeResponse>(`${basePath(routerId)}/like`, {
    method: 'POST',
    body: JSON.stringify({ viewerId, action }),
  });
}

export function submitReview(
  routerId: string,
  viewerId: string,
  input: ReviewInput,
): Promise<ReviewListResponse> {
  return request<ReviewListResponse>(`${basePath(routerId)}/reviews`, {
    method: 'POST',
    body: JSON.stringify({ ...input, viewerId }),
  });
}

export function removeReview(routerId: string, viewerId: string): Promise<ReviewListResponse> {
  return request<ReviewListResponse>(`${basePath(routerId)}/reviews`, {
    method: 'DELETE',
    body: JSON.stringify({ viewerId }),
  });
}
