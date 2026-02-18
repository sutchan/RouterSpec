'use client';

import Image from 'next/image';
import Link from 'next/link';
import { RouterSpec } from '@/lib/data';
import { useComparison } from '@/context/comparison-context';
import { Plus, Check, ArrowRight, Eye } from 'lucide-react';

interface RouterCardProps {
  router: RouterSpec;
  onQuickView?: (router: RouterSpec) => void;
}

export function RouterCard({ router, onQuickView }: RouterCardProps) {
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const isSelected = isInComparison(router.id);

  const toggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSelected) {
      removeRouter(router.id);
    } else {
      addRouter(router.id);
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(router);
  };

  return (
    <Link href={`/routers/${router.id}`} className="group relative block h-full">
      <div className="h-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all duration-300 hover:border-emerald-500/50 hover:bg-zinc-900 hover:shadow-lg hover:shadow-emerald-500/10">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
          <Image
            src={router.image}
            alt={router.model}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60" />
          
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              onClick={toggleCompare}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                isSelected
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'bg-zinc-800/80 text-zinc-400 backdrop-blur-sm hover:bg-white hover:text-black'
              }`}
              title={isSelected ? "Remove from comparison" : "Add to comparison"}
            >
              {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </button>
            
            {onQuickView && (
              <button
                onClick={handleQuickView}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800/80 text-zinc-400 backdrop-blur-sm transition-all hover:bg-blue-500 hover:text-white"
                title="Quick View"
              >
                <Eye className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="p-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full border border-zinc-700 bg-zinc-800/50 px-2 py-0.5 text-xs font-medium text-zinc-400">
              {router.brand}
            </span>
            <span className="text-xs font-mono text-emerald-400">{router.wifi_standard}</span>
          </div>

          <h3 className="mb-2 text-lg font-bold text-white group-hover:text-emerald-400">
            {router.model}
          </h3>

          <div className="mb-4 space-y-1 text-sm text-zinc-400">
            <div className="flex justify-between">
              <span>CPU</span>
              <span className="font-mono text-zinc-300">{router.cpu.split('(')[0]}</span>
            </div>
            <div className="flex justify-between">
              <span>RAM</span>
              <span className="font-mono text-zinc-300">{router.ram}</span>
            </div>
          </div>

          <div className="flex items-center text-sm font-medium text-emerald-500 opacity-0 transition-opacity group-hover:opacity-100">
            查看详情 <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
