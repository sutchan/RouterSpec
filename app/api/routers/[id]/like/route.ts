// Filename: app/api/routers/[id]/like/route.ts
// Version: v0.13.56

import {
  apiJson,
  enforceRateLimit,
  errorToResponse,
  readJsonBody,
} from '@/lib/engagement/api-utils';
import { assertRouter, EngagementError, setRouterLike } from '@/lib/engagement/service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface RouteContext {
  params: Promise<{ id: string }>;
}

function asObject(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new EngagementError('invalid_request', 'Request body must be an object', 400);
  }
  return value as Record<string, unknown>;
}

export async function POST(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    assertRouter(id);
    enforceRateLimit(request, 'engagement-like', id, 30, 60_000);
    const body = asObject(await readJsonBody(request));
    return apiJson(await setRouterLike(id, body.viewerId, body.action));
  } catch (error) {
    return errorToResponse(error);
  }
}
