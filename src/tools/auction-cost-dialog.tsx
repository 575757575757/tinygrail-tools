import { QueryNotice, useQueryTask } from './query-task';
import {
  type AuctionHistory as HistoryEntry, type CostRow, bidSpend,
  auctionLevels, auctionSummary, loadAuctionLevels, measureAuctionCost, weeklyHistory,
} from '@/lib/auction-cost';
import { auctionPeriod } from '@/lib/weekly-history';
import { ComboChart, DonutChart, LevelBadge, levelColor, groupLevels, levelGroup, groupName } from '@/lib/charts';
import { AuctionEditor } from './auction-editor';
import { toast } from '@/lib/toast';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import {
  cn,
  decodeHTMLEntities,
  formatCurrency,
  formatDateTime,
  formatInteger,
  notifyError,
} from '@/lib/utils';
import { ChevronDown, ChevronUp, Coins, Pencil, Gavel, History, LoaderCircle, Package, Users } from '@/tools/icons';
import { PaginatedList } from './paginated-list';
import { useEffect, useMemo, useState } from 'react';
import {
  ScanActions,
  ToolHeader,
  EmptyState,
  SectionCard,
  StatCard,
  diffToneClass,
  formatDiff,
} from './ui-bits';

/** 历史记录持久化键（与小圣杯界面共用同一份） */
const HISTORY_KEY = 'tinygrail-magic:auction-cost-history';

const showCC = (amount?: number) => amount === undefined ? '—' : `₵${formatCurrency(amount, { useWUnit: true })}`;

type SortKey = 'name' | 'spend' | 'price' | 'quantity' | 'valhalla' | 'cost';
const columns: [SortKey, string][] = [
  ['name', '角色'], ['price', '出价'], ['quantity', '我的股数'], ['spend', '当前竞拍 CC'],
  ['valhalla', '英灵殿'], ['cost', '所需 CC'],
];

const loadHistory = (): HistoryEntry[] => {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? weeklyHistory(parsed) : [];
  } catch {
    return [];
  }
};

const saveHistory = (entries: HistoryEntry[]) => {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(entries));
  } catch {
    // 忽略存储失败
  }
};

/**
 * 竞拍查询（独立工具版）
 *
 * 每个角色所需 = 我的出价 × 英灵殿剩余可拍卖股数（AuctionItem.Type），
 * 只统计竞拍中（State === 0）的记录。
 */
export function AuctionCostDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [rows, setRows] = useState<CostRow[]>([]);
  const total = useMemo(() => auctionSummary(rows), [rows]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [measuredAt, setMeasuredAt] = useState('');
  const [showDetail, setShowDetail] = useState(false);
  /** 明细排序 */
  const [sortKey, setSortKey] = useState<SortKey>('cost');
  const [sortDirection, setSortDirection] = useState<
    'asc' | 'desc'
  >('desc');
  const [history, setHistory] =
    useState<HistoryEntry[]>(loadHistory);
  const [showHistory, setShowHistory] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const { progress, notice, start, finish, interrupt } = useQueryTask<'measure' | 'levels'>(open, hasRun);
  const loading = progress === 'measure';
  const readingLevels = progress === 'levels';
  const busy = saving || readingLevels;

  // 历史变化时持久化
  useEffect(() => {
    saveHistory(history);
  }, [history]);

  /** 明细按当前字段排序 */
  const sortedRows = useMemo(() => [...rows].sort((a, b) => {
    const factor = sortDirection === 'desc' ? -1 : 1;
    switch (sortKey) {
      case 'name':
        return (
          decodeHTMLEntities(a.characterName).localeCompare(
            decodeHTMLEntities(b.characterName),
          ) * factor
        );
      case 'price':
        return (a.price - b.price) * factor;
      case 'spend':
      case 'quantity':
        if (a.quantity === undefined) return b.quantity === undefined ? 0 : 1;
        if (b.quantity === undefined) return -1;
        return (sortKey === 'spend' ? bidSpend(a)! - bidSpend(b)! : a.quantity - b.quantity) * factor;
      case 'valhalla':
        return (a.valhalla - b.valhalla) * factor;
      case 'cost':
      default:
        return (a.cost - b.cost) * factor;
    }
  }), [rows, sortKey, sortDirection]);

  const levels = useMemo(() => groupLevels(
    hasRun ? auctionLevels(rows) : (history[0]?.levels ?? []),
  ), [rows, hasRun, history]);
  const knownCount = levels.reduce((sum, item) => sum + item.count, 0);
  const visibleRows = selectedLevel === null ? sortedRows :
    sortedRows.filter((row) => levelGroup(row.level) === selectedLevel);
  const trend = [...history].reverse();

  function displayResult(next: CostRow[], time: string) {
    setRows(next);
    setMeasuredAt(time);
    setHasRun(true);
    const entry = {
      id: auctionPeriod(time), time, ...auctionSummary(next), levels: auctionLevels(next),
    };
    setHistory((current) => weeklyHistory([entry, ...current]));
  }

  async function readLevels() {
    if (saving) return;
    const signal = start('levels');
    if (!signal) return;
    try {
      const next = await loadAuctionLevels(rows, signal);
      if (signal.aborted) return;
      setRows(next);
      const updated = auctionLevels(next);
      setHistory((current) => current.map((entry) =>
        entry.time === measuredAt ? { ...entry, levels: updated } : entry));
      if (updated.reduce((n, level) => n + level.count, 0) < rows.length) {
        toast.info('部分等级读取失败，可再次点击补查');
      }
    } finally {
      finish(signal);
    }
  }

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((value) =>
        value === 'desc' ? 'asc' : 'desc',
      );
    } else {
      setSortKey(key);
      setSortDirection('desc');
    }
  };

  async function run() {
    if (saving) return;
    const signal = start('measure');
    if (!signal) return;
    setEditing(null);
    const startedAt = new Date().toISOString();

    try {
      const result = await measureAuctionCost(signal);
      if (!result || signal.aborted) return;
      const time = new Date().toISOString();
      if (auctionPeriod(startedAt) !== auctionPeriod(time)) throw new Error('已跨拍卖结算周期，请重新测算');
      setShowDetail(false);
      setSelectedLevel(null);
      displayResult(result.rows, time);
    } catch (error) {
      if (signal.aborted) return;
      notifyError(
        error instanceof Error
          ? error.message
          : '测算拍卖费用失败',
      );
    } finally {
      finish(signal);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => {
      if (!next && saving) { toast.info('正在提交竞拍修改，请稍候'); return; }
      if (!next) { interrupt(); setEditing(null); }
      onOpenChange(next);
    }}>
      <DialogContent data-tool="auction" aria-label="竞拍查询" className="sm:max-w-4xl">
        <ToolHeader icon={Gavel} title="竞拍查询" description="按本周出价，估算拍下英灵殿剩余股份所需的总额。">
          <ScanActions
            label={hasRun ? '重新测算' : '测算'}
            loading={loading || readingLevels}
            interrupt={interrupt}
            disabled={busy}
            run={run}
            count={history.length}
            expanded={showHistory}
            toggle={() => setShowHistory((value) => !value)}
          />
        </ToolHeader>
        <div className="tg-body">
          <QueryNotice message={notice} />
          {showHistory && (
            <SectionCard
              icon={History}
              title="历史与走势"
              hint={`${history.length} 期`}
              action={
                history.length > 0 ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs text-muted-foreground"
                    onClick={() => setHistory([])}
                  >
                    清空
                  </Button>
                ) : null
              }
            >
              <div className="mb-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <h3 className="mb-1 text-sm font-semibold">竞拍金额与英灵殿股数走势</h3>
                  <ComboChart height={144} lineLabel="所需 CC" barLabel="英灵殿股数"
                    values={trend.map((entry) => entry.cost)}
                    comparison={{ values: trend.map((entry) => entry.spend), label: '总计花费 CC', color: '#58dfbd' }}
                    barValues={trend.map((entry) => entry.shares)}
                    labels={trend.map((entry) => auctionPeriod(entry.time))}
                    formatValue={(value) => `₵${formatCurrency(value, { useWUnit: true })}`}
                    barFormatTick={(value) => formatInteger(value)}
                    barFormatValue={(value) => `${formatInteger(value)} 股`} />
                </div>
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-1">
                    <h3 className="text-sm font-semibold">角色等级分布</h3>
                    {hasRun && knownCount < rows.length && (
                      <Button size="sm" variant="secondary" disabled={busy || loading || !!editing} onClick={readLevels}>
                        {readingLevels ? '读取中…' : `补查等级 · ${rows.length - knownCount}`}
                      </Button>
                    )}
                  </div>
                  {levels.length ? (
                    <DonutChart size={136} thickness={17} centerLabel={hasRun ? '已知等级' : '最近测算'}
                      centerValue={formatInteger(knownCount)} unit="个角色"
                      slices={levels.map(({level, count}) => ({ label: groupName(level), value: count, color: levelColor(level) }))}
                      selectedIndex={selectedLevel === null ? null : levels.findIndex((item) => item.level === selectedLevel)}
                      onSelect={!hasRun || busy ? undefined : (index) => {
                        setSelectedLevel(index === null ? null : levels[index].level);
                        setEditing(null);
                        setShowDetail(true);
                      }} />
                  ) : <div className="flex h-32 items-center justify-center text-xs text-muted-foreground">
                    {rows.length ? '点击「补查等级」读取角色等级' : '暂无等级数据'}
                  </div>}
                </div>
              </div>
              {history.length === 0 ? (
                <EmptyState
                  icon={History}
                  title="暂无历史记录"
                  className="border-0"
                />
              ) : (
                <div className="tg-auction-history flex max-h-40 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50">
                  <div className="flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-[11px] text-muted-foreground">
                    <span className="flex-1">测算时间 / 数量</span>
                    <span className="tg-spend">总计花费 CC</span>
                    <span className="w-24 text-right">
                      所需 CC
                    </span>
                    <span className="w-20 text-right">
                      变化
                    </span>
                  </div>
                  {history.map((entry, index) => {
                    const older = history[index + 1];
                    const diff = older
                      ? entry.cost - older.cost
                      : null;
                    return (
                      <div
                        key={entry.id}
                        className="flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-xs transition-colors hover:bg-muted/30"
                      >
                        <div className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate font-medium">
                            {formatDateTime(
                              entry.time,
                              'simple',
                            )}
                          </span>
                          <span className="truncate text-[11px] text-muted-foreground">
                            {entry.characters} 个角色 /{' '}
                            {formatInteger(entry.shares)} 股
                          </span>
                        </div>
                        <span className="tg-spend text-emerald-300">{showCC(entry.spend)}</span>
                        <span className="w-24 shrink-0 text-right font-medium tabular-nums">
                          ₵
                          {formatCurrency(entry.cost, {
                            useWUnit: true,
                          })}
                        </span>
                        <span
                          className={cn(
                            'w-20 shrink-0 text-right tabular-nums',
                            diffToneClass(diff),
                          )}
                        >
                          {formatDiff(diff)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="mt-1.5 text-[11px] text-muted-foreground">
                北京时间周日 00:00 切换周期，每期保留最后一次测算。缺少个人股数的历史显示「—」。
              </div>
            </SectionCard>
          )}

          <SectionCard icon={Gavel} title="测算结果">
            {loading ? (
              <div className="flex flex-row items-center gap-x-2 text-xs text-muted-foreground">
                <LoaderCircle className="size-3 animate-spin" />
                正在测算…
              </div>
            ) : !hasRun ? (
              <EmptyState
                icon={Gavel}
                title="尚未测算"
                hint="点击上方「测算」开始"
                className="border-0"
              />
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <StatCard
                    icon={Coins}
                    label="合计所需 CC"
                    tone="amount"
                    value={`₵${formatCurrency(total.cost, { useWUnit: true })}`}
                  />
                  <StatCard icon={Coins} label="总计花费 CC" tone="success" value={showCC(total.spend)} />
                  <StatCard
                    icon={Users}
                    label="角色数"
                    value={`${formatInteger(total.characters)} 个`}
                  />
                  <StatCard
                    icon={Package}
                    label="英灵殿合计股数"
                    value={`${formatInteger(total.shares)} 股`}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-border/50 pt-2">
                  <span className="text-[11px] text-muted-foreground">
                    竞拍花费 = 出价 × 我的股数　·　所需 CC = 出价 × 英灵殿股数
                  </span>
                  {!showHistory && knownCount < rows.length && (
                    <Button size="sm" variant="secondary" disabled={busy || !!editing} onClick={readLevels}>
                      {readingLevels ? '读取中…' : `补查等级 · ${rows.length - knownCount}`}
                    </Button>
                  )}
                  {selectedLevel !== null && (
                    <Button variant="ghost" size="sm" disabled={saving} onClick={() => setSelectedLevel(null)}>
                      {groupName(selectedLevel)} · 清除筛选
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs"
                    disabled={saving}
                    onClick={() => { setEditing(null); setShowDetail((value) => !value); }}
                  >
                    {showDetail ? (
                      <ChevronUp />
                    ) : (
                      <ChevronDown />
                    )}
                    明细（{visibleRows.length}）
                  </Button>
                </div>
                {showDetail && (
                  <div className="tg-auctions mt-1 overflow-hidden rounded-lg border border-border/50">
                    <div className="tg-auction-row tg-auction-head bg-muted/50">
                      {columns.map(([key, label]) => (
                        <button type="button" key={key} onClick={() => toggleSort(key)} disabled={saving}
                          className="flex items-center gap-0.5 hover:text-foreground">
                          {label}
                          {sortKey === key && (sortDirection === 'desc'
                            ? <ChevronDown className="size-3" /> : <ChevronUp className="size-3" />)}
                        </button>
                      ))}
                      <span>操作</span>
                    </div>
                    <PaginatedList
                      data={visibleRows}
                      height={390}
                      locked={saving}
                      resetKey={sortKey + sortDirection + selectedLevel}
                      className="divide-y divide-border/50 overflow-y-auto"
                      renderItem={(row) => (
                        <div key={row.key}>
                          <div className="tg-auction-row hover:bg-muted/30">
                            <span className="flex min-w-0 items-center gap-1" title={`#${row.characterId} ${decodeHTMLEntities(row.characterName)}`}>
                              <span className="truncate">{decodeHTMLEntities(row.characterName)}</span>
                              <LevelBadge level={row.level} />
                            </span>
                            <span>₵{formatCurrency(row.price)}</span>
                            <span>{row.quantity === undefined ? '—' : formatInteger(row.quantity)}</span>
                            <span className="text-emerald-300">{showCC(bidSpend(row))}</span>
                            <span>{formatInteger(row.valhalla)}</span>
                            <strong>₵{formatCurrency(row.cost, { useWUnit: true })}</strong>
                            <Button size="sm" variant="ghost" className="h-7 text-xs" disabled={busy}
                              onClick={() => {
                                if (auctionPeriod(measuredAt) !== auctionPeriod(new Date().toISOString())) {
                                  notifyError('拍卖已进入新一期，请先重新测算');
                                  return;
                                }
                                setEditing(editing === row.key ? null : row.key);
                              }}>
                              <Pencil />{editing === row.key ? '收起' : '修改'}
                            </Button>
                          </div>
                          {editing === row.key && <AuctionEditor key={row.key} row={row}
                            close={() => setEditing(null)} onBusy={setSaving}
                            onSaved={(updated) => {
                              setEditing(null);
                              const now = new Date().toISOString();
                              if (auctionPeriod(now) !== auctionPeriod(measuredAt)) {
                                toast.info('提交期间已跨期，请重新测算核对竞拍');
                                return;
                              }
                              displayResult(rows.map((item) => item.key === updated.key ? updated : item), now);
                              toast.success('竞拍已修改，已更新本期测算');
                            }} />}
                        </div>
                      )}
                    />
                  </div>
                )}
              </>
            )}
          </SectionCard>
        </div>
      </DialogContent>
    </Dialog>
  );
}
