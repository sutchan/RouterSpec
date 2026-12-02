// Filename: components/error-boundary.tsx
// Version: v0.13.29

'use client';

import React, { Component, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TranslationContext } from '@/context/translation-context';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundaryBase extends Component<Props, State> {
  static contextType = TranslationContext;
  declare context: React.ContextType<typeof TranslationContext>;

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    const t = this.context?.t ?? ((key: string) => key);
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          id="error-fallback"
          className="page-container flex min-h-[400px] flex-col items-center justify-center text-center"
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
            <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="mb-2 text-xl font-bold text-zinc-900 dark:text-white">
            {t('error.title')}
          </h2>
          <p className="mb-6 max-w-md text-zinc-600 dark:text-zinc-400">
            {this.state.error?.message || t('error.message')}
          </p>
          <Button onClick={this.resetError}>
            <RefreshCw className="h-4 w-4" />
            {t('error.retry')}
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}

// 路由变化时通过 key 强制重挂载，避免 hasError 跨路由残留
export function ErrorBoundary(props: Props) {
  const pathname = usePathname();
  return <ErrorBoundaryBase key={pathname} {...props} />;
}
