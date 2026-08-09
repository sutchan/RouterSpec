// Filename: components/ui/badge.tsx
// Version: v0.13.18
// shadcn/ui Badge — themed to the RouterSpec brand system.
// Core rule: badges / chips use `rounded-full`.

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-brand-600 text-white',
        secondary:
          'border-transparent bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
        outline:
          'border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300',
        brand:
          'border-transparent bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
