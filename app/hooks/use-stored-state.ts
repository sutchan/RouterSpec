// Filename: app/hooks/use-stored-state.ts
// Version: v0.13.29

'use client';

import { useCallback, useEffect, useState } from 'react';
import { STORAGE_ERROR_EVENT, type Storage, type StorageErrorDetail } from '@/lib/storage';

// SSR 与客户端首帧使用确定性默认值，挂载后再恢复本地偏好，避免 hydration 不一致
export function useStoredState<T>(
  storage: Storage<T>,
  hydrate?: (stored: T) => T,
): { value: T; update: (next: T | ((prev: T) => T)) => void; hydrated: boolean } {
  const [value, setValue] = useState<T>(storage.defaultValue);
  const [hydratedKey, setHydratedKey] = useState<string | null>(null);
  const hydrated = hydratedKey === storage.key;

  useEffect(() => {
    const loaded = storage.load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 挂载后恢复本地偏好属合法初始化
    setValue(hydrate ? hydrate(loaded) : loaded);
    setHydratedKey(storage.key);
  }, [storage, hydrate]);

  // 仅在当前 key 完成恢复后回写，避免切换 storage 时把旧值写入新 key
  useEffect(() => {
    if (!hydrated) return;
    if (storage.save(value)) return;
    window.dispatchEvent(
      new CustomEvent<StorageErrorDetail>(STORAGE_ERROR_EVENT, {
        detail: { key: storage.key },
      }),
    );
  }, [hydrated, value, storage]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => (typeof next === 'function' ? (next as (p: T) => T)(prev) : next));
  }, []);

  return { value, update, hydrated };
}
