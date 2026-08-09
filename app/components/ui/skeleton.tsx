// Filename: components/ui/skeleton.tsx
// Version: v0.13.19
// shadcn/ui Skeleton — themed to the RouterSpec brand system.

import { cn } from '@/lib/utils';

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded bg-zinc-200 dark:bg-zinc-800', className)}
      {...props}
    />
  );
}

export { Skeleton };
