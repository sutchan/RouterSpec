// Filename: app/disclaimer/page.tsx
// Version: v0.5.2

import Link from 'next/link';
import { ArrowLeft, AlertTriangle, Info, ShieldCheck, ExternalLink } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        返回首页
      </Link>

      <h1 className="text-3xl font-bold mb-2">免责声明</h1>
      <p className="text-zinc-400 mb-8">请仔细阅读以下条款</p>

      <div className="space-y-8">
        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">信息准确性</h2>
              <div className="text-zinc-400 space-y-3">
                <p>
                  RouterSpec 尽力确保所提供的路由器硬件参数信息的准确性和完整性，但不保证信息的绝对准确性。
                  产品规格可能会随时间变化，我们建议在购买前通过官方渠道核实最新信息。
                </p>
                <p>
                  本网站展示的所有参数仅供参考，不构成任何购买建议或技术支持。因使用本网站信息而造成的任何损失，
                  RouterSpec 不承担任何责任。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Info className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">第三方产品</h2>
              <div className="text-zinc-400 space-y-3">
                <p>
                  本网站提及的所有产品名称、品牌、商标均归其各自所有者所有。RouterSpec 与这些公司没有任何关联或合作关系。
                </p>
                <p>
                  产品的图片、描述等内容仅用于展示目的，不代表我们对任何产品的认可或推荐。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">网站使用</h2>
              <div className="text-zinc-400 space-y-3">
                <p>
                  RouterSpec 保留随时修改或中断网站服务的权利，无需提前通知。
                  我们不对因网站不可用而造成的任何损失负责。
                </p>
                <p>
                  用户使用本网站即表示同意上述条款。如有任何疑问，请通过 GitHub 联系我们。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
              <ExternalLink className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">外部链接</h2>
              <div className="text-zinc-400 space-y-3">
                <p>
                  本网站可能包含指向第三方网站的链接。这些链接仅为方便用户而提供，RouterSpec 不对这些外部网站的内容、
                  隐私政策或做法承担任何责任。
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="text-center py-4">
          <p className="text-zinc-500 text-sm">最后更新：2026年2月</p>
        </div>
      </div>
    </div>
  );
}
