// Filename: components/toast.tsx
// Version: v0.13.29

'use client';

import { useToast, ToastType } from '@/context/toast-context';
import { useTranslation } from '@/context/translation-context';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const iconMap: Record<ToastType, typeof Info> = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
};

const styleMap: Record<ToastType, { container: string; icon: string }> = {
  info: {
    container: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30',
    icon: 'text-blue-600 dark:text-blue-400',
  },
  success: {
    container: 'bg-brand-50 dark:bg-brand-500/10 border-brand-200 dark:border-brand-500/30',
    icon: 'text-brand-600 dark:text-brand-400',
  },
  warning: {
    container: 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30',
    icon: 'text-amber-600 dark:text-amber-400',
  },
  error: {
    container: 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30',
    icon: 'text-red-600 dark:text-red-400',
  },
};

function ToastItem({
  toast,
  onRemove,
}: {
  toast: { id: string; message: string; type: ToastType };
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const Icon = iconMap[toast.type];
  const styles = styleMap[toast.type];

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg animate-in slide-in-from-right-full duration-300 ${styles.container}`}
      role="alert"
    >
      <Icon className={`h-5 w-5 flex-shrink-0 ${styles.icon}`} />
      <p className="flex-1 text-sm font-medium text-zinc-900 dark:text-white">{toast.message}</p>
      <button
        onClick={onRemove}
        className="flex-shrink-0 rounded-lg p-1 text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-700/50 transition-colors"
        aria-label={t('toast.dismiss')}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast();
  const { t } = useTranslation();

  if (toasts.length === 0) return null;

  return (
    <div
      id="toast-container"
      className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none"
      aria-live="polite"
      aria-label={t('a11y.notifications')}
    >
      {toasts.map((toast) => (
        <div key={toast.id} id={`toast-item-${toast.id}`} className="pointer-events-auto">
          <ToastItem toast={toast} onRemove={() => removeToast(toast.id)} />
        </div>
      ))}
    </div>
  );
}
