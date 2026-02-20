// Filename: app/settings/page.tsx
// Version: v0.5.3

'use client';

import Link from 'next/link';
import { ArrowLeft, Sun, Moon, Monitor, List, Sparkles, Layout, Eye, RefreshCw } from 'lucide-react';
import { useSettings } from '@/context/settings-context';

export default function SettingsPage() {
  const { settings, updateSettings, resetSettings } = useSettings();

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        返回首页
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">设置</h1>
        <p className="text-zinc-400">自定义你的 RouterSpec 体验</p>
      </div>

      <div className="space-y-6">
        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Sun className="h-5 w-5 text-amber-400" />
            外观
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">主题</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => updateSettings({ theme: 'light' })}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                    settings.theme === 'light'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                      : 'border-white/10 hover:border-white/20 text-zinc-400'
                  }`}
                >
                  <Sun className="h-4 w-4" />
                  <span className="text-sm">亮色</span>
                </button>
                <button
                  onClick={() => updateSettings({ theme: 'dark' })}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                    settings.theme === 'dark'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                      : 'border-white/10 hover:border-white/20 text-zinc-400'
                  }`}
                >
                  <Moon className="h-4 w-4" />
                  <span className="text-sm">暗色</span>
                </button>
                <button
                  onClick={() => updateSettings({ theme: 'auto' })}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                    settings.theme === 'auto'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                      : 'border-white/10 hover:border-white/20 text-zinc-400'
                  }`}
                >
                  <Monitor className="h-4 w-4" />
                  <span className="text-sm">自动</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">紧凑模式</label>
                <p className="text-xs text-zinc-500 mt-1">减少卡片间距，显示更多内容</p>
              </div>
              <button
                onClick={() => updateSettings({ compactMode: !settings.compactMode })}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  settings.compactMode ? 'bg-emerald-500' : 'bg-zinc-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.compactMode ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">启用动画</label>
                <p className="text-xs text-zinc-500 mt-1">页面过渡和交互动画</p>
              </div>
              <button
                onClick={() => updateSettings({ enableAnimations: !settings.enableAnimations })}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  settings.enableAnimations ? 'bg-emerald-500' : 'bg-zinc-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.enableAnimations ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <List className="h-5 w-5 text-blue-400" />
            列表设置
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">默认排序</label>
              <select
                value={settings.defaultSort}
                onChange={(e) => updateSettings({ defaultSort: e.target.value as any })}
                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-sm"
              >
                <option value="release-desc">发布时间（最新优先）</option>
                <option value="price-asc">价格（从低到高）</option>
                <option value="price-desc">价格（从高到低）</option>
                <option value="model-asc">型号（A-Z）</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-zinc-400 mb-2 block">每页显示数量</label>
              <select
                value={settings.itemsPerPage}
                onChange={(e) => updateSettings({ itemsPerPage: parseInt(e.target.value) as any })}
                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-sm"
              >
                <option value={12}>12 个</option>
                <option value={24}>24 个</option>
                <option value={48}>48 个</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">显示快速预览</label>
                <p className="text-xs text-zinc-500 mt-1">在列表中显示快速预览按钮</p>
              </div>
              <button
                onClick={() => updateSettings({ showQuickView: !settings.showQuickView })}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  settings.showQuickView ? 'bg-emerald-500' : 'bg-zinc-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.showQuickView ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-400" />
            高级
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">重置所有设置</label>
                <p className="text-xs text-zinc-500 mt-1">恢复到默认配置</p>
              </div>
              <button
                onClick={resetSettings}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                重置
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
