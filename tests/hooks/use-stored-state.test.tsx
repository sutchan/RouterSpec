// @vitest-environment jsdom
// Filename: tests/hooks/use-stored-state.test.tsx
// Version: v0.13.25

import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useStoredState } from '@/hooks/use-stored-state';
import { STORAGE_ERROR_EVENT, type Storage, type StorageErrorDetail } from '@/lib/storage';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
  container = null;
  root = null;
});

function mount(storage: Storage<string>) {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);

  function TestComponent() {
    const { hydrated, update } = useStoredState(storage);
    return (
      <button type="button" onClick={() => update('changed')}>
        {hydrated ? 'ready' : 'loading'}
      </button>
    );
  }

  act(() => root?.render(<TestComponent />));
}

function createStorage(save: (value: string) => boolean): Storage<string> {
  return {
    key: 'routerspec_test',
    defaultValue: 'default',
    load: () => 'stored',
    save,
    remove: () => true,
    has: () => true,
  };
}

describe('useStoredState', () => {
  it('保存失败时派发统一存储错误事件', () => {
    const details: StorageErrorDetail[] = [];
    const handler = (event: Event) => details.push((event as CustomEvent<StorageErrorDetail>).detail);
    window.addEventListener(STORAGE_ERROR_EVENT, handler);

    mount(createStorage(() => false));

    expect(details).toEqual([{ key: 'routerspec_test' }]);
    window.removeEventListener(STORAGE_ERROR_EVENT, handler);
  });

  it('保存成功时不派发错误事件', () => {
    const handler = vi.fn();
    window.addEventListener(STORAGE_ERROR_EVENT, handler);

    mount(createStorage(() => true));

    expect(handler).not.toHaveBeenCalled();
    window.removeEventListener(STORAGE_ERROR_EVENT, handler);
  });
});
