// Filename: components/error-boundary.tsx
// Version: v0.7.1

'use client';

import { Component, type ReactNode } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  title?: string;
  description?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface SectionErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  sectionName?: string;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

function DefaultErrorFallback({ 
  title, 
  description, 
  error 
}: { 
  title?: string; 
  description?: string;
  error: Error | null;
}) {
  const { t } = useTranslation();
  
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-6 rounded-full bg-red-500/10 p-6">
        <AlertTriangle className="h-12 w-12 text-red-500" />
      </div>
      <h2 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-white">
        {title || t('error.title') || 'Something went wrong'}
      </h2>
      <p className="mb-4 text-zinc-500 dark:text-zinc-400 max-w-md">
        {description || error?.message || t('error.message') || 'An unexpected error occurred. Please try again.'}
      </p>
      <div className="flex items-center gap-4">
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-medium text-white transition-colors hover:bg-emerald-500"
        >
          <RefreshCw className="h-4 w-4" />
          {t('error.reload') || 'Reload Page'}
        </button>
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3 font-medium text-zinc-700 dark:text-zinc-300 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <Home className="h-4 w-4" />
          {t('error.backHome') || 'Back to Home'}
        </Link>
      </div>
    </div>
  );
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <DefaultErrorFallback 
          title={this.props.title} 
          description={this.props.description}
          error={this.state.error}
        />
      );
    }

    return this.props.children;
  }
}

export class SectionErrorBoundary extends Component<SectionErrorBoundaryProps, SectionErrorBoundaryState> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): SectionErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error(`SectionErrorBoundary [${this.props.sectionName}] caught an error:`, error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-6 text-center">
          <AlertTriangle className="mb-3 h-8 w-8 text-red-500" />
          <h3 className="mb-2 text-lg font-semibold text-red-700 dark:text-red-400">
            {this.props.sectionName ? `Error in ${this.props.sectionName}` : 'Section Error'}
          </h3>
          <p className="text-sm text-red-600 dark:text-red-300">
            {this.state.error?.message || 'This section failed to load.'}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
