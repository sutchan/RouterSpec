// Filename: app/compare/compare-row.tsx
// Version: v0.13.29

import type { RouterSpec } from '@/lib/types/router';

interface CompareRowProps {
  label: string;
  data: RouterSpec[];
  field: keyof RouterSpec;
  highlight?: boolean;
  index?: number;
}

// 对比表单行：规格字段逐列展示，支持高亮最优值与斑马纹
export function CompareRow({ label, data, field, highlight = false, index = 0 }: CompareRowProps) {
  const isEven = index % 2 === 0;
  return (
    <tr
      className={`hover:bg-zinc-50 dark:hover:bg-zinc-900/30 ${isEven ? 'bg-zinc-50/50 dark:bg-zinc-900/20' : ''}`}
    >
      <th
        scope="row"
        className="bg-zinc-100/50 dark:bg-zinc-900/30 p-3 sm:p-4 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400"
      >
        {label}
      </th>
      {data.map((router) => (
        <td
          key={router.id}
          className={`p-3 sm:p-4 text-xs sm:text-sm font-mono ${highlight ? 'font-bold text-brand-600 dark:text-brand-400' : 'text-zinc-700 dark:text-zinc-200'}`}
        >
          {Array.isArray(router[field]) ? router[field].join('、') : String(router[field] ?? '—')}
        </td>
      ))}
    </tr>
  );
}
