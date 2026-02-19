// Filename: app/routers/page.tsx
// Version: v0.5.0

'use client';

import { useState, useRef } from 'react';
import { routers, brands, wifiStandards, RouterSpec } from '@/lib/data';
import { RouterCard } from '@/components/router-card';
import { QuickViewModal } from '@/components/quick-view-modal';
import { Search, Filter, X, ArrowUpDown, ChevronDown, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useClickOutside } from '@/hooks/use-click-outside';

type SortOption = 'date' | 'price' | 'model';
type SortOrder = 'asc' | 'desc';

const ITEMS_PER_PAGE = 12;

export default function RoutersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedRouter, setSelectedRouter] = useState<RouterSpec | null>(null);
  
  // Sorting state
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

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

  // Pagination logic
  const totalPages = Math.ceil(sortedRouters.length / ITEMS_PER_PAGE);
  const paginatedRouters = sortedRouters.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const toggleSort = (option: SortOption) => {
    setCurrentPage(1);
    if (sortBy === option) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(option);
      setSortOrder('desc'); // Default to desc for new sort
    }
  };

  const clearFilters = () => {
    setSelectedBrand(null);
    setSelectedStandard(null);
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleBrandChange = (val: string | null) => {
    setSelectedBrand(val);
    setCurrentPage(1);
  };

  const handleStandardChange = (val: string | null) => {
    setSelectedStandard(val);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-white">所有路由器</h1>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="搜索品牌或型号..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full rounded-full border border-zinc-800 bg-zinc-900/50 py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <Filter className="h-4 w-4" />
              <span className="font-medium">筛选:</span>
            </div>

            {/* Brand Dropdown */}
            <FilterDropdown
              label="品牌"
              value={selectedBrand}
              options={brands}
              onChange={handleBrandChange}
              searchable={true}
            />

            <div className="h-6 w-px bg-zinc-800 hidden lg:block" />

            {/* WiFi Standard Tags */}
            <div className="flex flex-wrap gap-2">
              {wifiStandards.map((std) => (
                <button
                  key={std}
                  onClick={() => handleStandardChange(selectedStandard === std ? null : std)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                    selectedStandard === std
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                      : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  {std}
                </button>
              ))}
            </div>

            {(selectedBrand || selectedStandard || searchQuery) && (
              <button
                onClick={clearFilters}
                className="ml-auto flex items-center gap-1 rounded-full bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-700 hover:text-white lg:ml-2"
              >
                <X className="h-3 w-3" /> 清除筛选
              </button>
            )}
          </div>

          <div className="h-px w-full bg-zinc-800 lg:h-8 lg:w-px" />

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-500">排序:</span>
            <SortDropdown 
              sortBy={sortBy} 
              sortOrder={sortOrder} 
              onSortChange={(option) => toggleSort(option)} 
            />
          </div>
        </div>
      </div>

      {paginatedRouters.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedRouters.map((router) => (
              <RouterCard 
                key={router.id} 
                router={router} 
                onQuickView={(r) => setSelectedRouter(r)}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              
              <span className="text-sm text-zinc-400">
                第 <span className="font-medium text-white">{currentPage}</span> 页，共 <span className="font-medium text-white">{totalPages}</span> 页
              </span>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/20 text-center">
          <Search className="mb-4 h-8 w-8 text-zinc-600" />
          <h3 className="text-lg font-medium text-zinc-400">未找到相关路由器</h3>
          <p className="text-sm text-zinc-600">尝试调整搜索词或筛选条件</p>
          <button 
            onClick={clearFilters}
            className="mt-4 text-sm text-emerald-500 hover:underline"
          >
            清除所有筛选
          </button>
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

function FilterDropdown({ label, value, options, onChange, searchable = false }: { 
  label: string; 
  value: string | null; 
  options: string[]; 
  onChange: (val: string | null) => void;
  searchable?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setIsOpen(false));

  const filteredOptions = options.filter(option => 
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setSearchTerm(''); // Reset search when opening
        }}
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
          value
            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
            : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-white'
        }`}
      >
        <span>{value || label}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-20 mt-2 w-56 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-xl animate-in fade-in zoom-in-95 duration-100">
          {searchable && (
            <div className="border-b border-zinc-800 p-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  placeholder={`搜索${label}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-md border border-zinc-800 bg-zinc-950 py-1.5 pl-7 pr-2 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
                  autoFocus
                />
              </div>
            </div>
          )}
          <div className="max-h-60 overflow-y-auto p-1">
            <button
              onClick={() => {
                onChange(null);
                setIsOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                !value ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <span>全部{label}</span>
              {!value && <Check className="h-3 w-3" />}
            </button>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    value === option ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                  }`}
                >
                  <span>{option}</span>
                  {value === option && <Check className="h-3 w-3" />}
                </button>
              ))
            ) : (
              <div className="px-3 py-2 text-center text-xs text-zinc-500">
                无匹配结果
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function SortDropdown({ sortBy, sortOrder, onSortChange }: {
  sortBy: SortOption;
  sortOrder: SortOrder;
  onSortChange: (option: SortOption) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setIsOpen(false));

  const getLabel = (option: SortOption) => {
    switch (option) {
      case 'date': return '发布时间';
      case 'price': return '价格';
      case 'model': return '型号';
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
      >
        <span>{getLabel(sortBy)}</span>
        <ArrowUpDown className="h-3 w-3" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-20 mt-2 w-40 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-xl animate-in fade-in zoom-in-95 duration-100">
          <div className="p-1">
            {(['date', 'price', 'model'] as SortOption[]).map((option) => (
              <button
                key={option}
                onClick={() => {
                  onSortChange(option);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  sortBy === option ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                }`}
              >
                <span>{getLabel(option)}</span>
                {sortBy === option && (
                  <span className="text-xs text-zinc-500">{sortOrder === 'asc' ? '升序' : '降序'}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
