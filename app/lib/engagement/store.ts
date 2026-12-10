// Filename: app/lib/engagement/store.ts
// Version: v0.13.48

import { get, put, BlobPreconditionFailedError, type PutCommandOptions } from '@vercel/blob';
import { createHash } from 'node:crypto';
import {
  emptyLikesState,
  emptyReviewsState,
  normalizeLikesState,
  normalizeReviewsState,
} from './state';
import type { RouterLikesState, RouterReviewsState } from './types';

const DEFAULT_PREFIX = 'router-engagement/v1';
const MAX_WRITE_ATTEMPTS = 4;

type BlobAccess = 'public' | 'private';

function getAccess(): BlobAccess {
  return process.env.ROUTER_ENGAGEMENT_ACCESS === 'private' ? 'private' : 'public';
}

function getNamespaceSecret(): string {
  return (
    process.env.ROUTER_ENGAGEMENT_SECRET?.trim() || process.env.BLOB_READ_WRITE_TOKEN?.trim() || ''
  );
}

/** 公共 Blob 仓库用服务端密钥派生不可枚举的路径段，避免他人扫路径读取互动数据 */
function getRouterNamespace(routerId: string): string {
  const secret = getNamespaceSecret();
  if (!secret) return 'default';
  return createHash('sha256')
    .update(`routerspec:blob:${secret}:${routerId}`)
    .digest('hex')
    .slice(0, 24);
}

export class EngagementStorageError extends Error {
  constructor(
    message: string,
    readonly cause?: unknown,
  ) {
    super(message);
    this.name = 'EngagementStorageError';
  }
}

function getPrefix(): string {
  const raw = process.env.ROUTER_ENGAGEMENT_PREFIX?.trim() || DEFAULT_PREFIX;
  if (!/^[A-Za-z0-9._/-]{1,100}$/.test(raw) || raw.includes('..')) return DEFAULT_PREFIX;
  return raw.replace(/^\/+|\/+$/g, '') || DEFAULT_PREFIX;
}

function blobPath(routerId: string, kind: 'likes' | 'reviews'): string {
  return `${getPrefix()}/${getRouterNamespace(routerId)}/${encodeURIComponent(routerId)}/${kind}.json`;
}

interface BlobState<T> {
  data: T;
  etag: string | null;
}

interface Mutation<T> {
  state: T;
  changed: boolean;
}

function isConcurrencyConflict(error: unknown): boolean {
  if (error instanceof BlobPreconditionFailedError) return true;
  const message = error instanceof Error ? error.message : String(error);
  return /already exists|precondition|etag|conflict/i.test(message);
}

function delay(attempt: number): Promise<void> {
  const wait = 50 * 2 ** attempt + Math.floor(Math.random() * 40);
  return new Promise((resolve) => setTimeout(resolve, wait));
}

async function readState<T>(
  pathname: string,
  normalize: (value: unknown) => T,
): Promise<BlobState<T>> {
  try {
    const result = await get(pathname, { access: getAccess(), useCache: false });
    if (!result) return { data: normalize(undefined), etag: null };
    if (result.statusCode === 304 || !result.stream) {
      throw new EngagementStorageError('Blob returned an unexpected 304 response');
    }

    const text = await new Response(result.stream).text();
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      throw new EngagementStorageError('Stored engagement JSON is corrupted', error);
    }
    return { data: normalize(parsed), etag: result.blob.etag };
  } catch (error) {
    if (error instanceof EngagementStorageError) throw error;
    throw new EngagementStorageError('Failed to read engagement state from Vercel Blob', error);
  }
}

async function mutateState<T>(
  pathname: string,
  normalize: (value: unknown) => T,
  mutate: (current: T) => Mutation<T>,
): Promise<T> {
  for (let attempt = 0; attempt < MAX_WRITE_ATTEMPTS; attempt += 1) {
    const current = await readState(pathname, normalize);
    const next = mutate(current.data);
    if (!next.changed) return next.state;

    const options: PutCommandOptions = {
      access: getAccess(),
      addRandomSuffix: false,
      allowOverwrite: Boolean(current.etag),
      cacheControlMaxAge: 60,
      contentType: 'application/json',
    };
    if (current.etag) options.ifMatch = current.etag;

    try {
      await put(pathname, JSON.stringify(next.state), options);
      return next.state;
    } catch (error) {
      if (!isConcurrencyConflict(error) || attempt === MAX_WRITE_ATTEMPTS - 1) {
        throw new EngagementStorageError('Failed to write engagement state to Vercel Blob', error);
      }
      await delay(attempt);
    }
  }

  throw new EngagementStorageError('Engagement write retry limit exceeded');
}

export function readLikesState(routerId: string): Promise<RouterLikesState> {
  return readState(blobPath(routerId, 'likes'), (value) =>
    normalizeLikesState(value, routerId),
  ).then((result) => result.data);
}

export function readReviewsState(routerId: string): Promise<RouterReviewsState> {
  return readState(blobPath(routerId, 'reviews'), (value) =>
    normalizeReviewsState(value, routerId),
  ).then((result) => result.data);
}

export function mutateLikesState(
  routerId: string,
  mutate: (current: RouterLikesState) => Mutation<RouterLikesState>,
): Promise<RouterLikesState> {
  return mutateState(
    blobPath(routerId, 'likes'),
    (value) => normalizeLikesState(value, routerId),
    mutate,
  );
}

export function mutateReviewsState(
  routerId: string,
  mutate: (current: RouterReviewsState) => Mutation<RouterReviewsState>,
): Promise<RouterReviewsState> {
  return mutateState(
    blobPath(routerId, 'reviews'),
    (value) => normalizeReviewsState(value, routerId),
    mutate,
  );
}

export { emptyLikesState, emptyReviewsState };
