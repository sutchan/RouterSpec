// Filename: context/toast-context.tsx
// Version: v0.11.0

'use client';

import { createContext, useContext, useState, useCallback, useRef, useMemo, useEffect, type ReactNode } from 'react';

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
    const truncatedMessage = message.length > MAX_TOAST_MESSAGE
      ? message.slice(0, MAX_TOAST_MESSAGE) + '...'
      : message;

    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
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

  // Memoize context value to prevent unnecessary re-renders of consuming components
  const value = useMemo(() => ({
    toasts,
    showToast,
    removeToast,
  }), [toasts, showToast, removeToast]);

  // Cleanup all pending timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutIdsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
      timeoutIdsRef.current.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
