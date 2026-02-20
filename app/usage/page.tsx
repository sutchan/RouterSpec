// Filename: app/usage/page.tsx
// Version: v0.5.2

import Link from 'next/link';
import { ArrowLeft, CheckCircle, Search, BarChart2, Plus, Minus } from 'lucide-react';

export default function UsagePage() {
  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        返回首页
      </Link>

      <h1 className="text-3xl font-bold mb-2">使用说明</h1>
      <p className="text-zinc-400 mb-8">了解如何使用 RouterSpec 进行路由器查询和对比</p>

      <div className="space-y-8">
        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
              <Search className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">浏览路由器列表</h2>
              <ul className="text-zinc-400 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>点击顶部导航栏的&quot;所有路由器&quot;查看完整列表</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>使用筛选器按品牌、系列、价格等条件过滤</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>点击路由器卡片查看详细参数</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Plus className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">添加到对比列表</h2>
              <ul className="text-zinc-400 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>在路由器卡片上点击&quot;+对比&quot;按钮添加到对比列表</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>最多可同时对比 4 款路由器</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>点击底部对比栏的&quot;-&quot;按钮移除路由器</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <BarChart2 className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">对比路由器</h2>
              <ul className="text-zinc-400 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>点击底部对比栏的&quot;对比&quot;按钮进入对比页面</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>在对比表格中查看各款路由器的详细参数对比</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>不同参数值会高亮显示，方便快速识别差异</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <Minus className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">清空对比列表</h2>
              <ul className="text-zinc-400 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>点击底部对比栏的&quot;清空&quot;按钮一键清空所有对比</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>也可以逐个点击路由器上的移除按钮</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
