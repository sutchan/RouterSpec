// Filename: components/router-card-media.tsx
// Version: v0.13.55

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Wifi } from 'lucide-react';
import type { RouterSummary } from '@/lib/types/router-summary';

interface RouterCardMediaProps {
  router: RouterSummary;
  imageSrc: string;
  gradient: string;
  displayName: string;
  descriptor?: string;
  isLogoFallback?: boolean;
}

// 产品图主导的卡面：全幅白底图台 + 品牌色顶条 + 标准角标，点击图台直达详情。
// 无实拍图时品牌 Logo 只占约 30%，避免被当成产品图撑满整个图台。
export function RouterCardMedia({
  router,
  imageSrc,
  gradient,
  displayName,
  descriptor,
  isLogoFallback = false,
}: RouterCardMediaProps) {
  return (
    <Link
      id={`router-card-media-${router.id}`}
      href={`/routers/${router.id}`}
      className="router-card-media group/media relative block aspect-[5/4] w-full overflow-hidden bg-white"
      aria-label={descriptor ? `${displayName}，${descriptor}` : displayName}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r ${gradient}`}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 h-3 w-2/3 -translate-x-1/2 rounded-[50%] bg-zinc-900/10 blur-md"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={isLogoFallback ? 'router-card-media__logo-frame' : 'relative h-full w-full'}
        >
          <Image
            id={`router-card-image-${router.id}`}
            src={imageSrc}
            alt={descriptor ? `${displayName}，${descriptor}` : displayName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="router-card-media__image h-full w-full bg-white object-contain"
          />
        </div>
      </div>
      <span className="absolute left-3 top-4 z-10 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-700 shadow-sm backdrop-blur-sm">
        {router.brand}
      </span>
      <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-zinc-900/85 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
        <Wifi className="h-3 w-3" aria-hidden="true" />
        {router.wifi_standard}
      </span>
    </Link>
  );
}
