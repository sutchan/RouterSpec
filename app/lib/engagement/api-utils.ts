// Filename: app/lib/engagement/api-utils.ts
// Version: v0.13.56

import { NextResponse } from 'next/server';
import { EngagementError } from './service';
import { EngagementStorageError } from './store';
import { checkRateLimit } from './rate-limit';
import type { ApiErrorBody } from './types';

const JSON_BODY_LIMIT_BYTES = 4096;
const NO_STORE = 'no-store, max-age=0';

export function apiJson<T>(data: T, status = 200): NextResponse<T> {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': NO_STORE },
  });
}

export function apiError(
  status: number,
  code: string,
  message: string,
  retryAfterSeconds?: number,
): NextResponse<ApiErrorBody> {
  const headers: Record<string, string> = { 'Cache-Control': NO_STORE };
  if (retryAfterSeconds) headers['Retry-After'] = String(retryAfterSeconds);
  return NextResponse.json({ error: { code, message } }, { status, headers });
}

export function errorToResponse(error: unknown): NextResponse<ApiErrorBody> {
  if (error instanceof EngagementError) {
    return apiError(error.status, error.code, error.message, error.retryAfterSeconds);
  }
  if (error instanceof EngagementStorageError) {
    console.error('Engagement storage error:', error.cause ?? error);
    return apiError(503, 'storage_unavailable', 'Engagement storage is temporarily unavailable');
  }
  console.error('Unhandled engagement API error:', error);
  return apiError(500, 'internal_error', 'Unexpected server error');
}

async function readBodyWithLimit(request: Request): Promise<string> {
  const body = request.body;
  if (!body) return '';

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > JSON_BODY_LIMIT_BYTES) {
        void reader.cancel().catch(() => undefined);
        throw new EngagementError('payload_too_large', 'Request body is too large', 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function readJsonBody(request: Request): Promise<unknown> {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    throw new EngagementError('invalid_request', 'Content-Type must be application/json', 400);
  }

  const declaredLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(declaredLength) && declaredLength > JSON_BODY_LIMIT_BYTES) {
    throw new EngagementError('payload_too_large', 'Request body is too large', 413);
  }

  let text: string;
  try {
    text = await readBodyWithLimit(request);
  } catch (error) {
    if (error instanceof EngagementError) throw error;
    throw new EngagementError('invalid_request', 'Unable to read request body', 400);
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new EngagementError('invalid_request', 'Request body must be valid JSON', 400);
  }
}

export function getClientIp(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    // 取链尾地址：它由最靠近本站的代理写入，比客户端可伪造的首段更可信
    const hops = forwarded
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);
    return hops[hops.length - 1] ?? 'unknown';
  }
  return 'unknown';
}

export function enforceRateLimit(
  request: Request,
  scope: string,
  routerId: string,
  limit: number,
  windowMs: number,
): void {
  const key = `${scope}:${getClientIp(request)}:${routerId}`;
  const result = checkRateLimit(key, limit, windowMs);
  if (!result.allowed) {
    throw new EngagementError(
      'rate_limited',
      'Too many requests, please retry later',
      429,
      result.retryAfterSeconds,
    );
  }
}
