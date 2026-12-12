// @vitest-environment jsdom
// Filename: tests/components/router-card-media.test.tsx
// Version: v0.13.55

import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { RouterSummary } from '@/lib/types/router-summary';

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    id,
    className,
    'aria-label': ariaLabel,
  }: {
    href: string;
    children: ReactNode;
    id?: string;
    className?: string;
    'aria-label'?: string;
  }) => (
    <a href={href} id={id} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({
    id,
    src,
    alt,
    className,
  }: {
    id?: string;
    src: string;
    alt: string;
    className?: string;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img id={id} src={src} alt={alt} className={className} />
  ),
}));

import { RouterCardMedia } from '../../app/components/router-card-media';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const router = {
  id: 'asus-rt-ax86u-pro',
  brand: 'ASUS',
  brand_zh: '华硕',
  model: 'RT-AX86U Pro',
  wifi_standard: 'WiFi 7',
} as unknown as RouterSummary;

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
  container = null;
  root = null;
});

describe('RouterCardMedia', () => {
  it('用大幅图台展示产品图并保留语义化 id 与链接', () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() =>
      root?.render(
        <RouterCardMedia
          router={router}
          imageSrc="https://example.com/router.webp"
          gradient="from-blue-50 to-indigo-100"
          displayName="华硕 RT-AX86U Pro"
          descriptor="WiFi 7 路由器"
        />,
      ),
    );

    const media = container?.querySelector('#router-card-media-asus-rt-ax86u-pro');
    expect(media?.classList.contains('router-card-media')).toBe(true);
    expect(media?.getAttribute('href')).toBe('/routers/asus-rt-ax86u-pro');

    const image = container?.querySelector('#router-card-image-asus-rt-ax86u-pro');
    expect(image?.getAttribute('src')).toBe('https://example.com/router.webp');
    expect(image?.getAttribute('alt')).toBe('华硕 RT-AX86U Pro，WiFi 7 路由器');
    expect(image?.classList.contains('object-contain')).toBe(true);
    expect(image?.classList.contains('h-full')).toBe(true);
    expect(image?.classList.contains('w-full')).toBe(true);
    expect(image?.classList.contains('bg-white')).toBe(true);
    expect(image?.className).not.toMatch(/(?:^|\s)p-\d/);
    expect(media?.classList.contains('bg-white')).toBe(true);
    expect(media?.textContent).toContain('WiFi 7');
  });

  it('品牌 Logo 回退时缩小到约 30% 并保留正常产品图逻辑', () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() =>
      root?.render(
        <RouterCardMedia
          router={router}
          imageSrc="/images/brands/asus.webp"
          gradient="from-blue-50 to-indigo-100"
          displayName="华硕 RT-AX86U Pro"
          descriptor="WiFi 7 路由器"
          isLogoFallback
        />,
      ),
    );

    const image = container?.querySelector('#router-card-image-asus-rt-ax86u-pro');
    expect(image?.getAttribute('src')).toBe('/images/brands/asus.webp');
    expect(image?.closest('.router-card-media__logo-frame')).not.toBeNull();
  });
});
