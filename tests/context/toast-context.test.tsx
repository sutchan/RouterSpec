// @vitest-environment jsdom
// Filename: tests/context/toast-context.test.tsx
// Version: v0.13.25

import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_ERROR_EVENT } from '@/lib/storage';
import { ToastProvider, useToast } from '@/context/toast-context';

vi.mock('@/context/translation-context', () => ({
  useTranslation: () => ({
    t: (key: string) => (key === 'error.storage' ? '存储失败，请重试' : key),
  }),
}));

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
  container = null;
  root = null;
});

function ToastList() {
  const { toasts } = useToast();
  return (
    <ul id="toast-list">
      {toasts.map((toast) => (
        <li key={toast.id} data-type={toast.type}>
          {toast.message}
        </li>
      ))}
    </ul>
  );
}

describe('ToastProvider', () => {
  it('监听存储错误事件并显示警告 Toast', () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() =>
      root?.render(
        <ToastProvider>
          <ToastList />
        </ToastProvider>,
      ),
    );

    act(() => {
      window.dispatchEvent(new CustomEvent(STORAGE_ERROR_EVENT, { detail: { key: 'demo' } }));
    });

    const items = container?.querySelectorAll('#toast-list li') ?? [];
    expect(items).toHaveLength(1);
    expect(items[0].textContent).toBe('存储失败，请重试');
    expect(items[0].getAttribute('data-type')).toBe('warning');
  });
});
