import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

/**
 * 徽标。
 *
 * 原实现用 class-variance-authority + @radix-ui/react-slot，
 * 工具集里 asChild 从未被使用，故改为查表。
 */

type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'destructive'
  | 'outline';

const BASE =
  'inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden';

const VARIANT_CLASS: Record<BadgeVariant, string> = {
  default:
    'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',
  secondary:
    'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',
  destructive:
    'border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/70',
  outline:
    'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
};

interface BadgeProps extends ComponentProps<'span'> {
  variant?: BadgeVariant;
}

function Badge({
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(BASE, VARIANT_CLASS[variant], className)}
      {...props}
    />
  );
}

export { Badge };
