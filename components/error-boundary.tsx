// Filename: components/error-boundary.tsx
// Version: v0.8.0

'use client';

import { Component, type ReactNode } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  title?: string;
  description?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const title = this.props.title || '页面加载失败';
      const description = this.props.description || this.state.error?.message || '发生了一个意外错误，请稍后重试。';

      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
          <div className="mb-6 rounded-full bg-red-500/10 p-6">
            <AlertTriangle className="h-12 w-12 text-red-500 dark:text-red-400" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-white">{title}</h2>
          <p className="mb-6 text-zinc-500 dark:text-zinc-400 max-w-md">
            {description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={this.handleReload}
              className="flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
            >
              <RefreshCw className="h-4 w-4" />
              重新加载
            </button>
            <Link
              href="/"
              className="flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-700"
            >
              <Home className="h-4 w-4" />
              返回首页
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

interface SectionErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  sectionName?: string;
}

export function SectionErrorBoundary({ children, fallback, sectionName }: SectionErrorBoundaryProps) {
  return (
    <ErrorBoundary
      fallback={fallback}
      title={`${sectionName || '内容'}加载失败`}
      description={`无法加载${sectionName || '内容'}，请刷新页面重试。`}
    >
      {children}
    </ErrorBoundary>
  );
}
