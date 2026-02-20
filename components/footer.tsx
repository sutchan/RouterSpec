// Filename: components/footer.tsx
// Version: v0.6.2

'use client';

import Link from 'next/link';
import { Github, FileText, Shield, ExternalLink, Database, Users, Wifi } from 'lucide-react';
import { routers, brands, wifiStandards } from '@/lib/data';

export function Footer() {
  const routerCount = routers.length;
  const brandCount = brands.length;
  const wifiStandardCount = wifiStandards.length;

  return (
    <footer className="border-t border-white/10 bg-zinc-950 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-4">RouterSpec</h3>
            <p className="text-zinc-400 text-sm mb-4">
              路由器硬件参数查询与对比工具，帮助你轻松找到适合的路由器。
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://github.com/sutchan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-zinc-200">快速链接</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/routers" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  所有路由器
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  对比工具
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-zinc-200">关于</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/usage" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm">
                  <FileText className="h-4 w-4" />
                  <span>使用说明</span>
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm">
                  <Shield className="h-4 w-4" />
                  <span>免责声明</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-zinc-800">
                <Database className="h-5 w-5 text-zinc-300" />
              </div>
              <div className="text-2xl font-bold text-white">{routerCount}</div>
              <div className="text-sm text-zinc-400">机型数量</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-zinc-800">
                <Users className="h-5 w-5 text-zinc-300" />
              </div>
              <div className="text-2xl font-bold text-white">{brandCount}</div>
              <div className="text-sm text-zinc-400">品牌数量</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-zinc-800">
                <Wifi className="h-5 w-5 text-zinc-300" />
              </div>
              <div className="text-2xl font-bold text-white">{wifiStandardCount}</div>
              <div className="text-sm text-zinc-400">WiFi 标准</div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <span>© {new Date().getFullYear()} RouterSpec. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <span className="px-2 py-1 rounded bg-zinc-800 text-zinc-300 font-mono text-xs">
              v0.6.2
            </span>
            <span>by Sut</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
