import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * 分页列表，替代 react-virtuoso（省 50.6 KB）。
 *
 * 相比「滚动到底追加」的渐进加载，分页保证 DOM 里最多只有一页行数，
 * 上千张挂单也只渲染 PAGE_SIZE 行，页面不会被明细拖慢。
 */

/** 每页条数 */
const PAGE_SIZE = 50;

interface PaginatedListProps<T> {
  data: T[];
  /** 列表容器高度（px） */
  height: number;
  /** 单行渲染函数 */
  renderItem: (item: T, index: number) => ReactNode;
  /** 变化时回到第一页（排序/筛选变化时需要） */
  resetKey?: string | number;
  className?: string;
  locked?: boolean;
}

export function PaginatedList<T>({
  data,
  height,
  renderItem,
  resetKey,
  className,
  locked = false,
}: PaginatedListProps<T>) {
  const [page, setPage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));

  // 排序/筛选变化时回到第一页
  useEffect(() => {
    setPage(0);
    if (containerRef.current) containerRef.current.scrollTop = 0;
  }, [resetKey]);

  // 数据变少时（例如重新统计结果更少）避免停在越界页
  useEffect(() => {
    setPage((current) => Math.min(current, totalPages - 1));
  }, [totalPages]);

  const goTo = (next: number) => {
    const target = Math.max(0, Math.min(next, totalPages - 1));
    setPage(target);
    if (containerRef.current) containerRef.current.scrollTop = 0;
  };

  const start = page * PAGE_SIZE;
  const shown = data.slice(start, start + PAGE_SIZE);

  return (
    <div className="flex flex-col">
      <div
        ref={containerRef}
        style={{ maxHeight: height }}
        className={className ?? 'overflow-y-auto'}
      >
        {shown.map((item, index) =>
          renderItem(item, start + index),
        )}
      </div>

      {data.length > PAGE_SIZE && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 px-2 py-1.5 text-[11px] text-muted-foreground">
          <span>
            第 {start + 1}–
            {Math.min(start + PAGE_SIZE, data.length)} 条 / 共{' '}
            {data.length} 条
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={locked || page === 0}
              onClick={() => goTo(page - 1)}
              className="rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              上一页
            </button>
            <span className="tabular-nums">
              {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={locked || page >= totalPages - 1}
              onClick={() => goTo(page + 1)}
              className="rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              下一页
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
