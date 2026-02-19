// Filename: app/page.tsx
// Version: v0.5.0

import Link from 'next/link';
import type { ReactNode } from 'react';
import { routers } from '@/lib/data';
import { RouterCard } from '@/components/router-card';
import { ShareButton } from '@/components/share-button';
import { Search, ArrowRight, Cpu, Wifi, Zap } from 'lucide-react';

export default function Home() {
  const featuredRouters = routers.slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 px-6 py-24 text-center shadow-2xl sm:px-12 md:py-32">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>
        
        <div className="relative z-10 mx-auto max-w-3xl space-y-8">
          <h1 className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl md:text-7xl">
            探索极致网络性能
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-400 sm:text-xl">
            专业的路由器硬件参数数据库。查询 CPU、内存、无线芯片方案，
            <br className="hidden sm:inline" />
            全方位对比，助你选出最强路由。
          </p>
          
          <div className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
            <Link
              href="/routers"
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 font-bold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/25"
            >
              <Search className="h-5 w-5" />
              浏览数据库
            </Link>
            <Link
              href="/compare"
              className="flex items-center justify-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-8 py-3.5 font-bold text-white backdrop-blur-sm transition-all hover:bg-zinc-800 hover:text-emerald-400"
            >
              开始对比
            </Link>
          </div>
          <div className="mx-auto flex justify-center">
            <ShareButton />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid gap-8 md:grid-cols-3">
        <FeatureCard
          icon={<Cpu className="h-8 w-8 text-emerald-400" />}
          title="硬核参数"
          description="深入了解处理器架构、核心频率、内存大小及闪存类型。"
        />
        <FeatureCard
          icon={<Wifi className="h-8 w-8 text-blue-400" />}
          title="无线规格"
          description="WiFi 6/6E/7 标准对比，MIMO 配置与无线速率详解。"
        />
        <FeatureCard
          icon={<Zap className="h-8 w-8 text-yellow-400" />}
          title="性能对比"
          description="多款机型同屏对比，优劣势一目了然，拒绝选择困难。"
        />
      </section>

      {/* Featured Routers */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">热门机型</h2>
            <p className="mt-2 text-zinc-400">当前最受关注的高性能路由器</p>
          </div>
          <Link
            href="/routers"
            className="group flex items-center gap-1 text-sm font-medium text-emerald-500 hover:text-emerald-400"
          >
            查看全部 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredRouters.map((router) => (
            <RouterCard key={router.id} router={router} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700 hover:bg-zinc-900">
      <div className="mb-4 inline-flex rounded-xl bg-zinc-950 p-3 shadow-inner">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
      <p className="text-zinc-400">{description}</p>
    </div>
  );
}
