// Filename: components/header.tsx
// Version: v0.5.1

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2, Search } from 'lucide-react';
import Image from 'next/image';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 font-bold text-xl text-white">
          <div className="relative h-8 w-8 overflow-hidden rounded-lg">
            <Image src="/logo.svg" alt="RouterSpec Logo" fill className="object-cover" />
          </div>
          <span>RouterSpec</span>
        </Link>

        <nav className="hidden md:flex gap-6">
          <Link
            href="/routers"
            className={`text-sm font-medium transition-colors hover:text-white ${
              pathname === '/routers' ? 'text-white' : 'text-zinc-400'
            }`}
          >
            所有路由器
          </Link>
          <Link
            href="/compare"
            className={`text-sm font-medium transition-colors hover:text-white ${
              pathname === '/compare' ? 'text-white' : 'text-zinc-400'
            }`}
          >
            对比
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/routers" className="md:hidden">
            <Search className="h-5 w-5 text-zinc-400" />
          </Link>
          <Link
            href="/compare"
            className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <BarChart2 className="h-4 w-4" />
            <span className="hidden sm:inline">对比列表</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
