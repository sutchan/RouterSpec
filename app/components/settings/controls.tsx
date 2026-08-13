// Filename: components/settings/controls.tsx
// Version: v0.13.24

import { cn } from '@/lib/utils';

/** 开关控件，用于简单的布尔偏好设置。 */
export function SettingsSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      id="setting-switch"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
        checked ? 'bg-brand-600' : 'bg-zinc-300 dark:bg-zinc-700'
      )}
    >
      <span
        className={cn(
          'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform',
          checked ? 'translate-x-5' : 'translate-x-0.5'
        )}
      />
    </button>
  );
}

/** 下拉选择控件，用于枚举型偏好设置（如排序方式、分页大小）。 */
export function SettingsSelect<T extends string | number>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <select
      id="setting-select"
      aria-label={label}
      value={String(value)}
      onChange={(e) => {
        const next = options.find((o) => String(o.value) === e.target.value)?.value;
        if (next !== undefined) onChange(next);
      }}
      className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-900 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-500/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
    >
      {options.map((o) => (
        <option key={String(o.value)} value={String(o.value)}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** 分段选择控件，用于少量互斥选项（如主题、语言）。 */
export function SettingsSegmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <div
      id="setting-segmented"
      role="radiogroup"
      aria-label={label}
      className="inline-flex flex-shrink-0 rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-700 dark:bg-zinc-800"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'rounded-md px-3 py-1 text-xs font-medium transition-colors',
            value === o.value
              ? 'bg-white text-brand-600 shadow-sm dark:bg-zinc-950 dark:text-brand-400'
              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** 设置行容器：左文案 + 右控件。 */
export function SettingRow({
  title,
  desc,
  control,
}: {
  title: string;
  desc: string;
  control: React.ReactNode;
}) {
  return (
    <div
      id="setting-row"
      className="flex items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/40"
    >
      <div className="space-y-1">
        <p className="text-sm font-semibold text-zinc-900 dark:text-white">{title}</p>
        <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{desc}</p>
      </div>
      <div className="flex-shrink-0">{control}</div>
    </div>
  );
}
