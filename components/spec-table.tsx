// Filename: components/spec-table.tsx
// Version: v0.5.2

import type { ReactNode } from 'react';
import { RouterSpec } from '@/lib/data';

interface SpecTableProps {
  router: RouterSpec;
}

export function SpecTable({ router }: SpecTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
      <table className="w-full text-left text-sm">
        <tbody className="divide-y divide-zinc-800">
          <Row label="品牌" value={router.brand} />
          <Row label="型号" value={router.model} />
          <Row label="价格区间" value={router.price_range} />
          <Row label="发布年份" value={router.release_date} />
          <Row label="WiFi 标准" value={router.wifi_standard} highlight />
          <Row label="无线速率" value={router.wireless_speed} />
          <Row label="处理器 (CPU)" value={router.cpu} />
          <Row label="芯片组" value={router.chipset} />
          <Row label="内存 (RAM)" value={router.ram} />
          <Row label="闪存 (Flash)" value={router.flash} />
          <Row label="端口配置" value={router.ports} />
          <Row label="天线数量" value={router.antennas} />
          <Row 
            label="支持协议" 
            value={
              <div className="flex flex-wrap gap-2">
                {router.protocols.map((p) => (
                  <span key={p} className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-300">
                    {p}
                  </span>
                ))}
              </div>
            } 
          />
          <Row label="尺寸" value={router.dimensions} />
          <Row label="重量" value={router.weight} />
          <Row 
            label="特性" 
            value={
              <div className="flex flex-wrap gap-2">
                {router.features.map((f) => (
                  <span key={f} className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-300">
                    {f}
                  </span>
                ))}
              </div>
            } 
          />
        </tbody>
      </table>
    </div>
  );
}

function Row({ label, value, highlight = false }: { label: string; value: ReactNode; highlight?: boolean }) {
  return (
    <tr className="group transition-colors hover:bg-zinc-800/50">
      <th className="w-1/3 px-6 py-4 font-medium text-zinc-400 group-hover:text-zinc-200">{label}</th>
      <td className={`px-6 py-4 font-mono ${highlight ? 'text-emerald-400 font-bold' : 'text-zinc-200'}`}>
        {value}
      </td>
    </tr>
  );
}
