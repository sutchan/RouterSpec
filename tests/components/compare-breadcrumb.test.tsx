// @vitest-environment jsdom
// Filename: tests/components/compare-breadcrumb.test.tsx
// Version: v0.13.25

import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/context/translation-context', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

import { CompareBreadcrumb } from '../../app/compare/compare-breadcrumb';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
  container = null;
  root = null;
});

describe('CompareBreadcrumb', () => {
  it('空态与有数据态复用同一组件且保留语义化 id', () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() =>
      root?.render(<CompareBreadcrumb id="compare-empty-breadcrumb" className="mb-8" />),
    );

    const nav = container?.querySelector('#compare-empty-breadcrumb');
    expect(nav?.getAttribute('aria-label')).toBe('Breadcrumb');
    expect(nav?.textContent).toContain('nav.home');
    expect(nav?.textContent).toContain('compare.title');
    expect(nav?.querySelector('a')?.getAttribute('href')).toBe('/');
  });
});
