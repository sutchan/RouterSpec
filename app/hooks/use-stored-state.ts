// Filename: app/hooks/use-stored-state.ts
// Version: v0.13.24

'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Storage } from '@/lib/storage';

// SSR 与客户端首帧使用确定性默认值，挂载后再恢复本地偏好，避免 hydration 不一致
export function useStoredState<T>(
  storage: Storage<T>,
  hydrate?: (stored: T) => T,
): { value: T; update: (next: T | ((prev: T) => T)) => void; hydrated: boolean } {
  const [value, setValue] = useState<T>(storage.defaultValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = storage.load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 挂载后恢复本地偏好属合法初始化
    setValue(hydrate ? hydrate(loaded) : loaded);
    setHydrated(true);
  }, [storage, hydrate]);

  // 挂载阶段不回写，避免用默认值覆盖用户已有偏好
  useEffect(() => {
    if (hydrated) storage.save(value);
  }, [hydrated, value, storage]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => (typeof next === 'function' ? (next as (p: T) => T)(prev) : next));
  }, []);

  return { value, update, hydrated };
}
