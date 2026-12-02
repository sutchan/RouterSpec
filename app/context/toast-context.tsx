// Filename: context/toast-context.tsx
// Version: v0.13.29

'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useMemo,
  useEffect,
  ReactNode,
} from 'react';
import { useTranslation } from '@/context/translation-context';
import { STORAGE_ERROR_EVENT } from '@/lib/storage';

export type ToastType = 'info' | 'success' | 'warning' | 'error';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  toasts: Toast[];
  showToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

// Security: Max toast message length to prevent UI overflow
const MAX_TOAST_MESSAGE = 200;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const { t } = useTranslation();
  // Store timeout IDs in ref for proper cleanup
  const timeoutIdsRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    // Clear the timeout if toast is manually removed
    const timeoutId = timeoutIdsRef.current.get(id);
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutIdsRef.current.delete(id);
    }
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    // Security: Truncate message if too long
    const truncatedMessage =
      message.length > MAX_TOAST_MESSAGE ? message.slice(0, MAX_TOAST_MESSAGE) + '...' : message;

    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const newToast: Toast = { id, message: truncatedMessage, type };

    setToasts((prev) => [...prev, newToast]);

    const durationMap: Record<ToastType, number> = {
      success: 2500,
      info: 4000,
      warning: 5000,
      error: 5000,
    };

    const timeoutId = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      timeoutIdsRef.current.delete(id);
    }, durationMap[type]);

    timeoutIdsRef.current.set(id, timeoutId);
  }, []);

  // 卸载时清理尚未触发的 Toast 定时器
  useEffect(() => {
    const timeoutIds = timeoutIdsRef.current;
    return () => {
      timeoutIds.forEach((id) => clearTimeout(id));
      timeoutIds.clear();
    };
  }, []);

  // 存储写入失败由写入方派发事件，这里统一提示
  useEffect(() => {
    const handleStorageError = () => showToast(t('error.storage'), 'warning');
    window.addEventListener(STORAGE_ERROR_EVENT, handleStorageError);
    return () => window.removeEventListener(STORAGE_ERROR_EVENT, handleStorageError);
  }, [showToast, t]);

  // Memoize context value to prevent unnecessary re-renders of consuming components
  const value = useMemo(
    () => ({
      toasts,
      showToast,
      removeToast,
    }),
    [toasts, showToast, removeToast],
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
