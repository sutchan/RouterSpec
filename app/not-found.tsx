// Filename: app/not-found.tsx
// Version: v0.5.2

import Link from 'next/link';
import { AlertCircle, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-6 rounded-full bg-zinc-900 p-6">
        <AlertCircle className="h-12 w-12 text-zinc-500" />
      </div>
      <h2 className="mb-2 text-3xl font-bold text-white">404 - 页面未找到</h2>
      <p className="mb-8 text-zinc-400">抱歉，您访问的页面不存在或已被移除。</p>
      <Link
        href="/"
        className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-medium text-white transition-hover hover:bg-emerald-500"
      >
        <Home className="h-4 w-4" />
        返回首页
      </Link>
    </div>
  );
}
