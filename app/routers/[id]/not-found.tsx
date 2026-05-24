// Filename: app/routers/[id]/not-found.tsx
// Version: v0.8.0

import Link from 'next/link';
import { Wifi } from 'lucide-react';

export default function RouterNotFound() {
  return (
    <div id="router-not-found" className="flex min-h-[50vh] sm:min-h-[60vh] flex-col items-center justify-center text-center px-4" role="alert">
      <div className="mb-4 sm:mb-6 rounded-full bg-zinc-100 dark:bg-zinc-900 p-4 sm:p-6">
        <Wifi className="h-10 w-10 sm:h-12 sm:w-12 text-zinc-400 dark:text-zinc-500" />
      </div>
      <h1 className="mb-2 text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">路由器未找到</h1>
      <p className="mb-4 text-sm sm:text-base text-zinc-500 dark:text-zinc-400">
        您查找的路由器不存在或已被移除
      </p>
      <Link 
        href="/routers" 
        className="mt-4 text-emerald-600 dark:text-emerald-500 hover:underline text-sm sm:text-base"
      >
        返回路由器列表
      </Link>
    </div>
  );
}
