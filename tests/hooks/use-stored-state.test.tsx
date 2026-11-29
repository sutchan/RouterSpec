// @vitest-environment jsdom
// Filename: tests/hooks/use-stored-state.test.tsx
// Version: v0.13.25

import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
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

function mount(
  storage: Storage<string>,
  hydrate?: (stored: string) => string,
  next: string | ((prev: string) => string) = 'changed',
) {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);

  function TestComponent() {
    const { hydrated, update } = useStoredState(storage, hydrate);
    return (
      <button type="button" onClick={() => update(next)}>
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
    const handler = (event: Event) =>
      details.push((event as CustomEvent<StorageErrorDetail>).detail);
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

  it('支持 hydrate 与函数式更新', () => {
    const saved: string[] = [];
    const storage = createStorage((value) => {
      saved.push(value);
      return true;
    });

    mount(
      storage,
      (stored) => `hydrated-${stored}`,
      (prev) => `${prev}!`,
    );
    act(() => container?.querySelector<HTMLButtonElement>('button')?.click());

    expect(saved).toEqual(['hydrated-stored', 'hydrated-stored!']);
  });
});
