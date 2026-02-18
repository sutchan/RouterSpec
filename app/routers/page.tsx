'use client';

import { useState } from 'react';
import { routers, brands, wifiStandards, RouterSpec } from '@/lib/data';
import { RouterCard } from '@/components/router-card';
import { QuickViewModal } from '@/components/quick-view-modal';
import { Search, Filter, X, ArrowUpDown } from 'lucide-react';

type SortOption = 'date' | 'price' | 'model';
type SortOrder = 'asc' | 'desc';

export default function RoutersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedRouter, setSelectedRouter] = useState<RouterSpec | null>(null);
  
  // Sorting state
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Filter logic
  const filteredRouters = routers.filter((router) => {
    const matchesSearch =
      router.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      router.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = selectedBrand ? router.brand === selectedBrand : true;
    const matchesStandard = selectedStandard ? router.wifi_standard === selectedStandard : true;
    return matchesSearch && matchesBrand && matchesStandard;
  });

  // Sort logic
  const sortedRouters = [...filteredRouters].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'date':
        // Assuming release_date is just a year string like "2022"
        comparison = parseInt(a.release_date) - parseInt(b.release_date);
        break;
      case 'price':
        // Extract first number from price range like "¥1200-¥1500"
        const getPrice = (p: string) => {
          const match = p.match(/\d+/);
          return match ? parseInt(match[0]) : 0;
        };
        comparison = getPrice(a.price_range) - getPrice(b.price_range);
        break;
      case 'model':
        comparison = a.model.localeCompare(b.model);
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const toggleSort = (option: SortOption) => {
    if (sortBy === option) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(option);
      setSortOrder('desc'); // Default to desc for new sort
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white">所有路由器</h1>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="搜索品牌或型号..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-zinc-800 bg-zinc-900/50 py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-sm text-zinc-400">
            <Filter className="h-4 w-4" />
            <span>筛选:</span>
          </div>
          
          {/* Brand Dropdown */}
          <select
            value={selectedBrand || ''}
            onChange={(e) => setSelectedBrand(e.target.value || null)}
            className="rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-sm text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">所有品牌</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          <div className="mx-2 h-6 w-px bg-zinc-800" />

          {wifiStandards.map((std) => (
            <button
              key={std}
              onClick={() => setSelectedStandard(selectedStandard === std ? null : std)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                selectedStandard === std
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                  : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-white'
              }`}
            >
              {std}
            </button>
          ))}

          {(selectedBrand || selectedStandard) && (
            <button
              onClick={() => {
                setSelectedBrand(null);
                setSelectedStandard(null);
              }}
              className="ml-auto flex items-center gap-1 text-xs text-zinc-500 hover:text-white"
            >
              <X className="h-3 w-3" /> 清除筛选
            </button>
          )}
        </div>

        {/* Sorting Controls */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">排序:</span>
          <div className="flex rounded-lg border border-zinc-800 bg-zinc-900/50 p-1">
            <button
              onClick={() => toggleSort('date')}
              className={`flex items-center gap-1 rounded px-3 py-1 text-xs font-medium transition-colors ${
                sortBy === 'date' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              发布时间
              {sortBy === 'date' && <ArrowUpDown className="h-3 w-3" />}
            </button>
            <button
              onClick={() => toggleSort('price')}
              className={`flex items-center gap-1 rounded px-3 py-1 text-xs font-medium transition-colors ${
                sortBy === 'price' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              价格
              {sortBy === 'price' && <ArrowUpDown className="h-3 w-3" />}
            </button>
            <button
              onClick={() => toggleSort('model')}
              className={`flex items-center gap-1 rounded px-3 py-1 text-xs font-medium transition-colors ${
                sortBy === 'model' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              型号
              {sortBy === 'model' && <ArrowUpDown className="h-3 w-3" />}
            </button>
          </div>
        </div>
      </div>

      {sortedRouters.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedRouters.map((router) => (
            <RouterCard 
              key={router.id} 
              router={router} 
              onQuickView={(r) => setSelectedRouter(r)}
            />
          ))}
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/20 text-center">
          <Search className="mb-4 h-8 w-8 text-zinc-600" />
          <h3 className="text-lg font-medium text-zinc-400">未找到相关路由器</h3>
          <p className="text-sm text-zinc-600">尝试调整搜索词或筛选条件</p>
        </div>
      )}

      {selectedRouter && (
        <QuickViewModal 
          router={selectedRouter} 
          onClose={() => setSelectedRouter(null)} 
        />
      )}
    </div>
  );
}
