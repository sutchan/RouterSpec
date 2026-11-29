// @vitest-environment jsdom
// Filename: tests/components/error-boundary.test.tsx
// Version: v0.13.25

import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';

const route = vi.hoisted(() => ({ path: '/' }));

vi.mock('next/navigation', () => ({
  usePathname: () => route.path,
}));

vi.mock('@/context/translation-context', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
  TranslationContext: { Provider: ({ children }: { children: ReactNode }) => children },
}));

import { ErrorBoundary } from '@/components/error-boundary';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
  container = null;
  root = null;
  route.path = '/';
});

function Broken(): never {
  throw new Error('boom');
}

function Healthy() {
  return <div id="healthy">ok</div>;
}

describe('ErrorBoundary', () => {
  it('捕获子树错误并在路由切换后重置', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() =>
      root?.render(
        <ErrorBoundary>
          <Broken />
        </ErrorBoundary>,
      ),
    );
    expect(container?.querySelector('#error-fallback')).not.toBeNull();

    route.path = '/routers';
    act(() =>
      root?.render(
        <ErrorBoundary>
          <Healthy />
        </ErrorBoundary>,
      ),
    );
    expect(container?.querySelector('#healthy')?.textContent).toBe('ok');
    consoleError.mockRestore();
  });

  it('支持重置按钮与自定义 fallback', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() =>
      root?.render(
        <ErrorBoundary fallback={<div id="custom-fallback">custom</div>}>
          <Broken />
        </ErrorBoundary>,
      ),
    );
    expect(container?.querySelector('#custom-fallback')?.textContent).toBe('custom');

    act(() =>
      root?.render(
        <ErrorBoundary>
          <Broken />
        </ErrorBoundary>,
      ),
    );
    const retry = container?.querySelector<HTMLButtonElement>('#error-fallback button');
    act(() => retry?.click());
    expect(container?.querySelector('#error-fallback')).not.toBeNull();
    consoleError.mockRestore();
  });
});
