import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

/** 自写进度条，替代 @radix-ui/react-progress。 */
interface ProgressProps extends ComponentProps<'div'> {
  value?: number;
  max?: number;
  rootColor?: string;
  indicatorColor?: string;
}

function Progress({
  className,
  value,
  max = 100,
  rootColor = 'bg-primary/20',
  indicatorColor = 'bg-primary',
  ...props
}: ProgressProps) {
  // 归一到 0–100，避免越界导致指示条溢出
  const percent = Math.min(
    100,
    Math.max(0, max > 0 ? ((value || 0) / max) * 100 : 0),
  );

  return (
    <div
      role="progressbar"
      aria-valuenow={value ?? 0}
      aria-valuemin={0}
      aria-valuemax={max}
      data-slot="progress"
      className={cn(
        'bg-primary/20 relative h-2 w-full overflow-hidden rounded-full',
        rootColor,
        className,
      )}
      {...props}
    >
      <div
        data-slot="progress-indicator"
        className={cn(
          'h-full w-full flex-1 transition-all',
          indicatorColor,
        )}
        style={{ transform: `translateX(-${100 - percent}%)` }}
      />
    </div>
  );
}

export { Progress };
