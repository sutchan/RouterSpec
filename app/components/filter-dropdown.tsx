// Filename: components/filter-dropdown.tsx
// Version: v0.13.29

'use client';

import { useState, useRef, useId } from 'react';
import { Search, ChevronDown, Check } from 'lucide-react';
import { useClickOutside } from '@/hooks/use-click-outside';

interface FilterDropdownProps {
  label: string;
  value: string | null;
  options: string[];
  onChange: (val: string | null) => void;
  searchable?: boolean;
  allLabel?: string;
}

export function FilterDropdown({
  label,
  value,
  options,
  onChange,
  searchable = false,
  allLabel,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useClickOutside(ref, () => setIsOpen(false));

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div id={`filter-dropdown-${uid}`} className="relative" ref={ref}>
      <button
        id={`filter-dropdown-trigger-${uid}`}
        onClick={() => {
          setIsOpen(!isOpen);
          setSearchTerm('');
        }}
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
          value
            ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-400'
            : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
        }`}
      >
        <span>{value || label}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          id={`filter-dropdown-menu-${uid}`}
          className="absolute left-0 top-full z-20 mt-2 w-56 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-xl animate-in fade-in zoom-in-95 duration-100"
        >
          {searchable && (
            <div
              id={`filter-dropdown-search-${uid}`}
              className="border-b border-zinc-200 dark:border-zinc-800 p-2"
            >
              <div className="relative">
                <Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
                <input
                  type="text"
                  placeholder={`Search ${label}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-md border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 py-1.5 pl-7 pr-2 text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-brand-500 focus:outline-none"
                  autoFocus
                />
              </div>
            </div>
          )}
          <div id={`filter-dropdown-options-${uid}`} className="max-h-60 overflow-y-auto p-1">
            <button
              onClick={() => {
                onChange(null);
                setIsOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                !value
                  ? 'bg-brand-500/10 text-brand-600 dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200'
              }`}
            >
              <span>{allLabel || `All ${label}`}</span>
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
                    value === option
                      ? 'bg-brand-500/10 text-brand-600 dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200'
                  }`}
                >
                  <span>{option}</span>
                  {value === option && <Check className="h-3 w-3" />}
                </button>
              ))
            ) : (
              <div className="px-3 py-2 text-center text-xs text-zinc-500">No results</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
