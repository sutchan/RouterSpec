// Filename: components/home/stat-card.tsx
// Version: v0.13.29

interface StatCardProps {
  value: string;
  label: string;
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div
      id="stat-card"
      className="stat-card rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-900/50 sm:rounded-2xl sm:p-6"
    >
      <div className="mb-1.5 text-3xl font-extrabold gradient-text sm:text-4xl lg:text-5xl">
        {value}
      </div>
      <div className="text-xs font-medium text-zinc-500 sm:text-sm">{label}</div>
    </div>
  );
}
