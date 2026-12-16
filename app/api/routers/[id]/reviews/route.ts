// Filename: app/api/routers/[id]/reviews/route.ts
// Version: v0.13.56

import {
  apiJson,
  enforceRateLimit,
  errorToResponse,
  readJsonBody,
} from '@/lib/engagement/api-utils';
import {
  assertRouter,
  createRouterReview,
  deleteOwnRouterReview,
  EngagementError,
} from '@/lib/engagement/service';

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
    enforceRateLimit(request, 'engagement-review-write', id, 6, 10 * 60_000);
    const body = asObject(await readJsonBody(request));
    return apiJson(
      await createRouterReview(id, {
        viewerId: body.viewerId as string,
        userName: body.userName as string,
        rating: body.rating as number,
        comment: body.comment as string,
      }),
    );
  } catch (error) {
    return errorToResponse(error);
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    assertRouter(id);
    enforceRateLimit(request, 'engagement-review-delete', id, 10, 10 * 60_000);
    const body = asObject(await readJsonBody(request));
    return apiJson(await deleteOwnRouterReview(id, body.viewerId));
  } catch (error) {
    return errorToResponse(error);
  }
}
