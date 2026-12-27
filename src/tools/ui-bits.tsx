import { Button } from '@/components/ui/button';
import { DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { ChevronDown, ChevronUp, History, LoaderCircle, RefreshCw, Square } from './icons';
import type { ComponentProps, FC, ReactNode } from 'react';
import { cn, formatCurrency } from '@/lib/utils';

/** 图标组件类型（自写 SVG 图标） */
type IconComponent = FC<ComponentProps<'svg'>>;

export function ToolHeader({ icon: Icon, title, description, children }: {
  icon: IconComponent;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="tg-header">
      <span className="tg-icon"><Icon /></span>
      <div className="min-w-0">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription className="mt-1 text-xs">{description}</DialogDescription>
      </div>
      {children}
    </header>
  );
}

export function ScanActions({
  label, loading, disabled, run, count, expanded, toggle, interrupt,
}: {
  label: string;
  loading: boolean;
  disabled?: boolean;
  run: () => void;
  interrupt?: () => void;
  count: number;
  expanded: boolean;
  toggle: () => void;
}) {
  return (
    <div className="tg-actions">
      {loading && interrupt ? (
        <Button size="sm" variant="secondary" onClick={interrupt}>
          <Square />中断查询
        </Button>
      ) : (
        <Button size="sm" disabled={loading || disabled} onClick={run}>
          {loading ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
          {label}
        </Button>
      )}
      <Button size="sm" variant="secondary" aria-expanded={expanded} onClick={toggle}>
        <History />历史 {count}
        {expanded ? <ChevronUp /> : <ChevronDown />}
      </Button>
    </div>
  );
}

type Tone = 'default' | 'amount' | 'info' | 'success';

const toneClass: Record<Tone, string> = {
  default: 'text-foreground',
  amount: 'text-amber-400',
  info: 'text-sky-400',
  success: 'text-emerald-400',
};

/** 统计指标卡：图标 + 标签 + 数值 */
export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  tone = 'default',
}: {
  icon: IconComponent;
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  tone?: Tone;
}) {
  return (
    <div className="tg-stat" data-tone={tone}>
      <span className="tg-stat-icon">
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[11px] text-muted-foreground">
          {label}
        </div>
        <div
          className={cn(
            'tg-number font-semibold tabular-nums',
            toneClass[tone],
          )}
        >
          {value}
        </div>
        {hint ? (
          <div className="mt-0.5 truncate text-[10px] text-muted-foreground/70">
            {hint}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** 空状态：虚线框 + 图标 + 主副文案 */
export function EmptyState({
  icon: Icon,
  title,
  hint,
  className,
}: {
  icon: IconComponent;
  title: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border/70 px-3 py-8 text-center',
        className,
      )}
    >
      <Icon className="size-5 text-muted-foreground/50" />
      <div className="text-xs text-muted-foreground">
        {title}
      </div>
      {hint ? (
        <div className="text-[11px] text-muted-foreground/60">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

/** 分区卡片：标题行（图标 + 标题 + 右侧操作）+ 内容 */
export function SectionCard({
  icon: Icon,
  title,
  hint,
  action,
  children,
  className,
  bodyClassName,
}: {
  icon?: IconComponent;
  title: ReactNode;
  hint?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      className={cn(
        'tg-section',
        className,
      )}
    >
      <div className="tg-section-heading">
        <div className="flex min-w-0 items-center gap-1.5">
          {Icon ? (
            <Icon className="tg-section-icon size-4 shrink-0" />
          ) : null}
          <span className="truncate text-sm font-semibold">
            {title}
          </span>
          {hint ? (
            <span className="truncate text-[11px] text-muted-foreground">
              {hint}
            </span>
          ) : null}
        </div>
        {action ? (
          <div className="shrink-0">{action}</div>
        ) : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

/** 金额变化：null 显示占位，正负带符号 */
export const formatDiff = (diff: number | null) => {
  if (diff === null) return '—';
  if (diff === 0) return '₵0';
  return `${diff > 0 ? '+' : '-'}₵${formatCurrency(
    Math.abs(diff),
    {
      useWUnit: true,
    },
  )}`;
};

/** 涨跌配色：涨红跌绿（A 股习惯） */
export const diffToneClass = (diff: number | null) =>
  diff === null || diff === 0
    ? 'text-muted-foreground'
    : diff > 0
      ? 'text-red-400'
      : 'text-emerald-400';
