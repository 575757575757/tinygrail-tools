import {
  AutoReplenishEvent,
  useAutoReplenishStore,
} from '@/store/auto-replenish';
import {
  cn,
  decodeHTMLEntities,
  formatCurrency,
  formatDateTime,
  formatInteger,
} from '@/lib/utils';
import { ChevronDown, ChevronUp, ScrollText } from '@/tools/icons';
import { useState } from 'react';
import { PaginatedList } from '@/tools/paginated-list';

const statusMeta: Record<
  AutoReplenishEvent['status'],
  { label: string; className: string }
> = {
  info: {
    label: '记录',
    className: 'bg-sky-500/10 text-sky-300',
  },
  success: {
    label: '成功',
    className: 'bg-green-500/10 text-green-300',
  },
  skipped: {
    label: '跳过',
    className: 'bg-amber-500/10 text-amber-300',
  },
  failed: {
    label: '失败',
    className: 'bg-red-500/10 text-red-300',
  },
};

function EventRow({ event }: { event: AutoReplenishEvent }) {
  const meta = statusMeta[event.status];
  return (
    <div className="space-y-1 px-3 py-2 text-xs hover:bg-muted/20">
      <div className="flex items-center gap-2">
        <span className={cn('rounded px-1.5 py-0.5 text-[11px]', meta.className)}>{meta.label}</span>
        <span className="min-w-0 flex-1 truncate font-medium" title={`#${event.characterId}`}>
          {decodeHTMLEntities(event.characterName) || `#${event.characterId}`}
        </span>
        <span className="text-muted-foreground" title={formatDateTime(event.time, 'simple')}>
          {formatDateTime(event.time, 'simple', true)}
        </span>
      </div>
      <div className="text-muted-foreground">{event.message}</div>
      <div className="flex flex-wrap gap-x-3 tabular-nums">
        {event.price > 0 && <span>单价 ₵{formatCurrency(event.price)}</span>}
        {event.originalAmount > 0 && <span>原单 {formatInteger(event.originalAmount)} 股</span>}
        {event.filledAmount > 0 && event.status !== 'skipped' && (
          <span>成交 {formatInteger(event.filledAmount)} 股</span>
        )}
      </div>
    </div>
  );
}

export function ReplenishHistory() {
  const events = useAutoReplenishStore((state) => state.events);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<AutoReplenishEvent['status'] | 'all'>('all');
  const visible = filter === 'all' ? events : events.filter((event) => event.status === filter);

  return (
    <div className="overflow-hidden rounded-lg border border-border/60 bg-muted/10">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/30">
        <span className="flex items-center gap-2 font-medium">
          <ScrollText className="size-4" />
          补单记录（{events.length}）
          <span className="text-xs text-muted-foreground">最近 24 小时</span>
        </span>
        {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
      </button>
      {open && (
        <div className="border-t border-border/50">
          {events.length > 0 && (
            <div className="flex flex-wrap gap-1 border-b border-border/50 px-2 py-1.5">
              {(['all', 'success', 'skipped', 'failed', 'info'] as const).map((key) => {
                const count = key === 'all' ? events.length : events.filter((event) => event.status === key).length;
                if (!count && key !== filter) return null;
                return (
                  <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
                    className={cn('rounded-md px-2 py-1 text-xs hover:bg-muted',
                      filter === key ? 'bg-muted text-foreground' : 'text-muted-foreground')}>
                    {key === 'all' ? '全部' : statusMeta[key].label} · {count}
                  </button>
                );
              })}
            </div>
          )}
          {visible.length === 0 ? (
            <div className="py-3 text-center text-xs text-muted-foreground">暂无对应记录</div>
          ) : (
            <PaginatedList data={visible} height={256} resetKey={filter}
              className="divide-y divide-border/50 overflow-y-auto"
              renderItem={(event) => <EventRow key={event.id} event={event} />} />
          )}
        </div>
      )}
    </div>
  );
}
