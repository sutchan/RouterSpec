// Filename: app/api/routers/[id]/engagement/route.ts
// Version: v0.13.56

import { apiJson, enforceRateLimit, errorToResponse } from '@/lib/engagement/api-utils';
import { assertRouter, getEngagementSnapshot } from '@/lib/engagement/service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    assertRouter(id);
    enforceRateLimit(request, 'engagement-read', id, 120, 60_000);
    const viewerId =
      request.headers.get('x-viewer-id')?.trim() ||
      new URL(request.url).searchParams.get('viewerId');
    return apiJson(await getEngagementSnapshot(id, viewerId));
  } catch (error) {
    return errorToResponse(error);
  }
}
