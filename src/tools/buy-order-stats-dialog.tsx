import { QueryNotice, useQueryTask } from './query-task';
import { auctionPeriod, latestPerWeek } from '@/lib/weekly-history';
import { editBuyOrder, readActions, type ActionStatus } from '@/lib/order-actions';
import { AutoReplenishContent } from '@/components/auto-replenish';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { OrderBook, OrderCharacter } from './order-book';
import { belowMarket, hasQuote, repeatedCharacters } from '@/lib/order-book';
import { ComboChart, DonutChart, groupLevels, groupName, levelGroup, levelColor } from '@/lib/charts';
import type { OrderScanResult } from '@/lib/order-scan';
import { runOrderScan } from '@/lib/order-scan';
import { loadOrderSnapshot } from '@/lib/order-snapshot';
import { useAutoReplenishStore } from '@/store/auto-replenish';

import {
  cn,
  decodeHTMLEntities,
  formatCurrency,
  formatDateTime,
  formatInteger,
  notifyError,
} from '@/lib/utils';
import { ArrowDownUp, Check, ChevronDown, ChevronUp, Coins, History, Layers, LoaderCircle, Package, Pencil, RefreshCw, Users, X } from '@/tools/icons';
import {
  ScanActions,
  ToolHeader,
  EmptyState,
  SectionCard,
  StatCard,
  diffToneClass,
  formatDiff,
} from './ui-bits';
import { PaginatedList } from './paginated-list';
import { toast } from '@/lib/toast';
import { useEffect, useMemo, useState } from 'react';

/** 历史记录持久化键（与小圣杯界面共用同一份） */
const HISTORY_KEY = 'tinygrail-magic:bid-stat-history';
/** 最近一次统计结果持久化键：刷新页面后恢复本次统计与挂单明细 */
const LAST_SCAN_KEY = 'tinygrail-magic:bid-stat-last';
type SortKey = 'current' | 'total' | 'amount' | 'price' | 'name';
type SortDirection = 'desc' | 'asc';

interface OrderRow {
  key: string;
  characterId: number;
  characterName: string;
  level: number;
  orderId: number;
  price: number;
  current?: number | null;
  amount: number;
  total: number;
  type: number;
}

interface LevelCount {
  level: number;
  count: number;
}

interface HistoryEntry {
  id: string;
  time: string;
  amount: number;
  orders: number;
  shares: number;
  characters: number;
  levels: LevelCount[];
}

const loadHistory = (): HistoryEntry[] => {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? latestPerWeek(parsed.filter((item) => item &&
      [item.amount, item.orders, item.shares, item.characters].every(Number.isFinite))) : [];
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

/** 最近一次统计结果（用于刷新页面后恢复明细） */
interface LastScanState {
  userId?: number | null;
  time: string;
  rows: OrderRow[];
  total: {
    orders: number;
    shares: number;
    amount: number;
    characters: number;
  };
  levels: LevelCount[];
}

const isValidRow = (value: unknown): value is OrderRow => {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<OrderRow>;
  return (
    typeof row.key === 'string' &&
    typeof row.characterId === 'number' &&
    typeof row.characterName === 'string' &&
    typeof row.level === 'number' &&
    typeof row.orderId === 'number' &&
    typeof row.price === 'number' &&
    typeof row.amount === 'number' &&
    typeof row.total === 'number' &&
    typeof row.type === 'number'
  );
};

const loadLastScan = (): LastScanState | null => {
  try {
    const raw = localStorage.getItem(LAST_SCAN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LastScanState>;
    if (
      !parsed ||
      !Array.isArray(parsed.rows) ||
      !Array.isArray(parsed.levels) ||
      !parsed.total
    ) {
      return null;
    }
    const rows = parsed.rows;
    if (!rows.length || !rows.every(isValidRow) || rows.length !== parsed.total.orders ||
        !parsed.levels.every((entry) => entry && Number.isFinite(entry.level) &&
          Number.isFinite(entry.count))) return null;
    const total = parsed.total;
    return {
      userId: parsed.userId,
      time:
        typeof parsed.time === 'string'
          ? parsed.time
          : new Date().toISOString(),
      rows,
      total: {
        orders: Number(total.orders) || 0,
        shares: Number(total.shares) || 0,
        amount: Number(total.amount) || 0,
        characters: Number(total.characters) || 0,
      },
      levels: parsed.levels,
    };
  } catch {
    return null;
  }
};

const saveLastScan = (state: LastScanState) => {
  try {
    localStorage.setItem(LAST_SCAN_KEY, JSON.stringify(state));
  } catch {
    // 存储失败或超额时忽略，不影响正常统计
  }
};

/**
 * 买入挂单金额（工具集版）
 *
 * 单一界面：金额统计 + 自动补单合并展示。
 * - 一次扫描同时供统计与补单基准使用，不重复抓取。
 * - 明细可排序、点击角色名跳转、行内改价改股。
 * - 历史含金额走势与角色等级分布。
 */
export function BuyOrderStatsDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const replenishFromSnapshot = useAutoReplenishStore(
    (state) => state.replenishFromSnapshot,
  );
  // 刷新页面后恢复上次统计的明细，不会清空
  const [initialScan] = useState(loadLastScan);
  const [rows, setRows] = useState<OrderRow[]>(
    () => initialScan?.rows ?? [],
  );
  const [total, setTotal] = useState(
    () =>
      initialScan?.total ?? {
        orders: 0,
        shares: 0,
        amount: 0,
        characters: 0,
      },
  );
  const [levels, setLevels] = useState<LevelCount[]>(
    () => initialScan?.levels ?? [],
  );
  /** 最近一次统计时间（展示 + 持久化） */
  const [scanTime, setScanTime] = useState<string | null>(
    () => initialScan?.time ?? null,
  );
  const [showDetail, setShowDetail] = useState(
    () => (initialScan?.rows.length ?? 0) > 0,
  );
  const [history, setHistory] =
    useState<HistoryEntry[]>(loadHistory);
  const [showHistory, setShowHistory] = useState(false);
  const [bookKey, setBookKey] = useState<string | null>(null);
  const [onlyRepeated, setOnlyRepeated] = useState(false);
  const [onlyBelow, setOnlyBelow] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('total');
  const [sortDirection, setSortDirection] =
    useState<SortDirection>('desc');
  const [editingKey, setEditingKey] = useState<string | null>(
    null,
  );
  const [editPrice, setEditPrice] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [savingKey, setSavingKey] = useState<string | null>(
    null,
  );
  const [hasScanned, setHasScanned] = useState(
    () => (initialScan?.rows.length ?? 0) > 0,
  );
  /** 选中的等级（点击饼图图例），null 表示不筛选 */
  const [selectedLevel, setSelectedLevel] = useState<
    number | null
  >(null);
  /** 补单进行中 */
  const [replenishing, setReplenishing] = useState(false);
  /** 上一次明细快照的概要（基准时间与张数） */
  const [snapshotInfo, setSnapshotInfo] = useState<{
    time: string;
    orders: number;
    scanTime?: string;
  } | null>(null);
  const checking = useAutoReplenishStore((state) => state.phase === 'checking');
  const userId = useAutoReplenishStore((state) => state.userId);
  const [scanUserId, setScanUserId] = useState(initialScan?.userId);
  const wrongAccount = !!scanUserId && scanUserId !== userId;
  const busy = savingKey !== null || checking || replenishing;
  const { progress, setProgress, notice: scanNotice, setNotice: setScanNotice, start, finish, interrupt } =
    useQueryTask<{ current: number; total: number }>(open, hasScanned);
  const loading = progress !== null;
  const [edited, setEdited] = useState<Record<string, ActionStatus>>({});
  const trackedOrders = useAutoReplenishStore((state) => state.trackedOrders);
  const hasEdits = Object.keys(edited).length > 0;
  const snapshotItems = useMemo(() => rows.map(({ characterId, characterName,
    level, orderId, price, amount, type }) => ({
    characterId, characterName, level, orderId, price, amount, type,
  })), [rows]);

  useEffect(() => {
    if (!open || !userId || !scanTime) return;
    const refreshEdits = () => {
      try {
        const actions = readActions(userId);
        const markers: Record<string, ActionStatus> = {};
        for (const { key } of rows) {
          const entry = actions[key];
          if (entry && entry.at >= Date.parse(scanTime)) markers[key] = entry.status;
        }
        setEdited(markers);
      } catch {
        setScanNotice('读取委托操作记录失败，请核对委托。');
      }
    };
    refreshEdits();
    window.addEventListener('storage', refreshEdits);
    return () => window.removeEventListener('storage', refreshEdits);
  }, [open, userId, scanTime, rows]);

  // 打开弹窗时读一次基准信息，用于展示
  useEffect(() => {
    if (!open) return;
    const snapshot = loadOrderSnapshot(userId);
    setSnapshotInfo(
      snapshot
        ? { time: snapshot.time, orders: snapshot.orders, scanTime: snapshot.scanTime }
        : null,
    );
  }, [open, userId, trackedOrders]);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const sortedRows = useMemo(() => {
    const factor = sortDirection === 'desc' ? -1 : 1;
    return [...rows].sort((a, b) => {
      switch (sortKey) {
        case 'current':
          if (!hasQuote(a.current)) return hasQuote(b.current) ? 1 : 0;
          if (!hasQuote(b.current)) return -1;
          return (a.current - b.current) * factor;
        case 'amount':
          return (a.amount - b.amount) * factor;
        case 'price':
          return (a.price - b.price) * factor;
        case 'name':
          return (
            decodeHTMLEntities(a.characterName).localeCompare(
              decodeHTMLEntities(b.characterName),
            ) * factor
          );
        case 'total':
        default:
          return (a.total - b.total) * factor;
      }
    });
  }, [rows, sortDirection, sortKey]);

  // 筛选只影响可见行，自动补单始终比较完整明细。
  const levelRows = useMemo(() => selectedLevel === null
    ? sortedRows : sortedRows.filter((row) => levelGroup(row.level) === selectedLevel),
  [sortedRows, selectedLevel]);
  const repeated = useMemo(() => repeatedCharacters(levelRows), [levelRows]);
  const candidates = useMemo(() => onlyRepeated
    ? levelRows.filter((row) => repeated.has(row.characterId)) : levelRows,
  [levelRows, onlyRepeated, repeated]);
  const cheaper = useMemo(() => candidates.filter(belowMarket), [candidates]);
  const visibleRows = onlyBelow ? cheaper : candidates;
  const missingQuotes = levelRows.some((row) => !hasQuote(row.current));

  useEffect(() => {
    setBookKey(null);
  }, [sortKey, sortDirection, selectedLevel, onlyBelow, onlyRepeated, showDetail, open]);

  // 重新统计后数据变了，若选中的等级已不存在则自动取消筛选
  useEffect(() => {
    if (selectedLevel === null) return;
    if (!rows.some((row) => levelGroup(row.level) === selectedLevel)) {
      setSelectedLevel(null);
    }
  }, [rows, selectedLevel]);

  function applyScan(
    scan: OrderScanResult,
    recordHistory: boolean,
  ) {
    const orderRows: OrderRow[] = [];
    let orderCount = 0;
    let shareCount = 0;
    let amountTotal = 0;
    let characterCount = 0;
    const levelMap = new Map<number, number>();

    scan.characters.forEach((character) => {
      const trading = scan.tradingByCharacter.get(
        character.CharacterId,
      );
      if (!trading) return;
      const bids = trading.Bids.filter((bid) => bid.Amount > 0);
      if (bids.length === 0) return;

      characterCount += 1;
      const level = Number(character.Level) || 0;
      levelMap.set(level, (levelMap.get(level) ?? 0) + 1);
      const name =
        character.Name || `#${character.CharacterId}`;
      bids.forEach((bid) => {
        orderRows.push({
          key: `${character.CharacterId}-${bid.Id}`,
          characterId: character.CharacterId,
          characterName: name,
          level,
          orderId: bid.Id,
          price: bid.Price,
          current: hasQuote(character.Current) ? character.Current : null,
          amount: bid.Amount,
          total: bid.Price * bid.Amount,
          type: bid.Type,
        });
        orderCount += 1;
        shareCount += bid.Amount;
        amountTotal += bid.Price * bid.Amount;
      });
    });

    const levelList = Array.from(levelMap.entries())
      .map(([level, count]) => ({ level, count }))
      .sort((a, b) => b.level - a.level);

    const nextTotal = {
      orders: orderCount,
      shares: shareCount,
      amount: amountTotal,
      characters: characterCount,
    };
    const time = new Date().toISOString();

    if (!hasScanned && orderRows.length > 0) setShowDetail(true);
    setEditingKey(null);
    setEdited({});
    setBookKey(null);
    setRows(orderRows);
    setTotal(nextTotal);
    setLevels(levelList);
    setScanTime(time);
    setScanUserId(userId);
    // 持久化本次结果，刷新页面后可以恢复明细与汇总
    if (orderRows.length > 0) {
      saveLastScan({
        userId,
        time,
        rows: orderRows,
        total: nextTotal,
        levels: levelList,
      });
    } else {
      try {
        localStorage.removeItem(LAST_SCAN_KEY);
      } catch {
        // 忽略
      }

    }

    // 注意：这里不能保存快照。
    // 「上一次明细」是补单的对比基准，若统计时就覆盖，
    // 补单时会把本次明细和它自己对比，永远得出"无成交"。
    // 快照只在补单完成后由 replenishFromSnapshot 更新。

    if (recordHistory) {
      setHistory((current) =>
        latestPerWeek([
          {
            id: auctionPeriod(time),
            time,
            amount: amountTotal,
            orders: orderCount,
            shares: shareCount,
            characters: characterCount,
            levels: levelList,
          },
          ...current,
        ]),
      );
    }
  }

  async function run() {
    if (loading || busy) return;
    const signal = start({ current: 0, total: 0 });
    if (!signal) return;

    try {
      const scan = await runOrderScan({
        onProgress: (current, totalCount) =>
          setProgress({ current, total: totalCount }),
        signal,
      });
      // 非完整统计（中断/部分角色失败）直接忽略，保留上一次的明细与汇总。
      if (signal.aborted) return;
      if (!scan.complete) {
        if (!scan.failed) return interrupt();
        throw new Error(`统计不完整，${scan.failed} 个角色读取失败`);
      }
      applyScan(scan, true);
      setHasScanned(true);
    } catch (error) {
      if (signal.aborted) return;
      const reason = error instanceof Error ? error.message : '统计买单金额失败';
      const message = hasScanned ? `${reason}，已保留上一次结果` : reason;
      setScanNotice(message);
      notifyError(message);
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

  /**
   * 依据上一次明细快照补单。
   * 对比当前明细与基准，只补完全成交与部分成交的挂单。
   */
  const runSnapshotReplenish = async () => {
    if (busy || loading || !hasScanned || !scanTime || !userId || wrongAccount) return;
    setReplenishing(true);
    try {
      await replenishFromSnapshot(snapshotItems, scanTime);
      toast.info(useAutoReplenishStore.getState().lastCheckMessage);
    } catch (error) {
      notifyError(
        error instanceof Error ? error.message : '补单失败',
      );
    } finally {
      setReplenishing(false);
    }
  };

  const startEdit = (row: OrderRow) => {
    setEditingKey(row.key);
    setEditPrice(String(row.price));
    setEditAmount(String(row.amount));
  };

  const cancelEdit = () => {
    setEditingKey(null);
    setSavingKey(null);
  };

  const saveEdit = async (row: OrderRow) => {
    const price = Number(editPrice);
    if (loading || busy) return;
    const amount = Number(editAmount);
    if (!Number.isFinite(price) || price <= 0) {
      notifyError('单价必须是大于 0 的数字');
      return;
    }
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      notifyError('股数必须是大于 0 的整数');
      return;
    }

    if (price === row.price && amount === row.amount) {
      cancelEdit();
      return;
    }

    if (!userId || !scanTime || wrongAccount || edited[row.key]) return;
    setBookKey(null);
    setSavingKey(row.key);
    try {
      await editBuyOrder(userId, row, price, amount, scanTime);
      setEdited((current) => ({ ...current, [row.key]: '已改单' }));
      toast.success(`已改单 ₵${formatCurrency(price)} × ${formatInteger(amount)}，未重新统计`);
    } catch (error) {
      notifyError(error instanceof Error ? error.message : '修改挂单失败');
      setEdited((current) => ({ ...current, [row.key]: '待核对' }));
    } finally {
      setEditingKey(null);
      setSavingKey(null);
    }
  };

  const newestHistory = [...history].reverse();
  // 未统计时回退到最近一次历史记录的等级分布，避免打开历史看不到饼图
  const latestEntry = history[0];
  const levelSource = groupLevels(levels.length > 0 ? levels : (latestEntry?.levels ?? []));
  const levelFromHistory =
    levels.length === 0 && levelSource.length > 0;
  const levelCharacterCount =
    levels.length > 0
      ? total.characters
      : (latestEntry?.characters ?? 0);
  const pieSlices = levelSource.map((item) => ({
    label: groupName(item.level),
    value: item.count,
    color: levelColor(item.level),
  }));
  /** 选中等级在饼图里的下标，用于高亮；-1 归一为 null */
  const selectedSliceIndex =
    selectedLevel === null
      ? null
      : (() => {
          const index = levelSource.findIndex(
            (item) => item.level === selectedLevel,
          );
          return index === -1 ? null : index;
        })();
  const trendLabels = newestHistory.map((entry) =>
    auctionPeriod(entry.time),
  );
  const amountValues = newestHistory.map(
    (entry) => entry.amount,
  );
  const shareValues = newestHistory.map(
    (entry) => entry.shares,
  );

  const sortButton = (key: SortKey, label: string) => (
    <button
      type="button"
      onClick={() => toggleSort(key)}
      className={cn(
        'flex items-center gap-0.5 rounded px-1 py-0.5 transition-colors hover:bg-muted/60 hover:text-foreground',
        sortKey === key
          ? 'font-medium text-foreground'
          : 'text-muted-foreground',
      )}
    >
      {label}
      {sortKey === key &&
        (sortDirection === 'desc' ? (
          <ChevronDown className="size-3" />
        ) : (
          <ChevronUp className="size-3" />
        ))}
    </button>
  );

  const renderOrderRow = (row: OrderRow) => (
    <div
      key={row.key}
      className="border-b border-border/40 transition-colors last:border-0 hover:bg-muted/30"
    >
      <div className="tg-order-row grid items-center gap-x-2 px-2 py-1.5 text-xs">
        <OrderCharacter
          characterId={row.characterId}
          name={decodeHTMLEntities(row.characterName)}
          level={row.level}
          expanded={bookKey === row.key}
          onToggle={() => setBookKey((key) => key === row.key ? null : row.key)}
        />
        <span className={belowMarket(row) ? 'text-amber-300' : 'text-muted-foreground'}>
          ₵{formatCurrency(row.price)}
        </span>
        <span className="tg-current">
          {hasQuote(row.current) ? `₵${formatCurrency(row.current)}` : '—'}
        </span>
        <span className="text-muted-foreground">
          {formatInteger(row.amount)}
        </span>
        <span className="text-right font-medium tabular-nums">
          ₵{formatCurrency(row.total, { useWUnit: true })}
        </span>
        <span className="flex justify-end">
          <Button
            size="sm"
            variant="ghost"
            className="h-6 px-1.5 text-[11px]"
            disabled={loading || busy || wrongAccount || !userId || !!edited[row.key]}
            onClick={() =>
              editingKey === row.key
                ? cancelEdit()
                : startEdit(row)
            }
          >
            {edited[row.key] ?? (
              <>{editingKey === row.key ? <X /> : <Pencil />}改单</>
            )}
          </Button>
        </span>
      </div>
      {bookKey === row.key && <OrderBook key={row.key} characterId={row.characterId} />}
      {editingKey === row.key && (
        <div className="mx-2 mb-2 flex flex-col gap-2 rounded-lg border border-border/50 bg-muted/20 p-2 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1">
            <Label className="text-xs">新单价</Label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={editPrice}
              onChange={(event) =>
                setEditPrice(event.target.value)
              }
            />
          </div>
          <div className="flex-1 space-y-1">
            <Label className="text-xs">新股数</Label>
            <Input
              type="number"
              min="1"
              step="1"
              value={editAmount}
              onChange={(event) =>
                setEditAmount(event.target.value)
              }
            />
          </div>
          <Button
            size="sm"
            disabled={loading || busy || wrongAccount || !userId || !!edited[row.key]}
            onClick={() => saveEdit(row)}
          >
            {savingKey === row.key ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <Check />
            )}
            撤单并重挂
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={(next) => {
      if (!next && (savingKey || replenishing)) {
        toast.info('请等待当前挂单操作完成');
        return;
      }
      if (!next) interrupt();
      onOpenChange(next);
    }}>
      <DialogContent data-tool="buy" aria-label="买入挂单金额" className="sm:max-w-4xl">
        <ToolHeader icon={Coins} title="买入挂单金额" description="手动刷新统计，明细保存在当前浏览器。">
          <ScanActions
            label="重新统计"
            loading={loading}
            disabled={busy}
            interrupt={interrupt}
            run={run}
            count={history.length}
            expanded={showHistory}
            toggle={() => setShowHistory((value) => !value)}
          />
        </ToolHeader>
        <div className="tg-body">
          <QueryNotice message={scanNotice} />
          {hasEdits && (
            <p role="status" className="text-xs text-amber-300">
              挂单已操作，明细和汇总仍为上次统计值。点击「重新统计」后可按最新明细补单。
            </p>
          )}
          {wrongAccount && userId && (
            <p className="text-xs text-amber-400">上次明细属于其他账号，请先重新统计。</p>
          )}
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
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex min-w-0 flex-col">
                  <div className="mb-1 text-sm font-semibold">
                    挂单金额与总股数走势
                  </div>
                  <ComboChart
                    values={amountValues}
                    barValues={shareValues}
                    labels={trendLabels}
                    lineColor="#f59e0b"
                    barColor="#3b82f6"
                    lineLabel="挂单金额"
                    barLabel="总股数"
                    height={144}
                    formatValue={(value) =>
                      `₵${formatCurrency(value, { useWUnit: true })}`
                    }
                    formatTick={(value) =>
                      `₵${formatCurrency(value, { useWUnit: true })}`
                    }
                    barFormatValue={(value) =>
                      `${formatInteger(value)} 股`
                    }
                    barFormatTick={(value) =>
                      formatInteger(value)
                    }
                  />
                </div>
                <div className="flex min-w-0 flex-col items-center">
                  <div className="mb-1 self-start text-sm font-semibold">
                    角色等级分布
                  </div>
                  {pieSlices.length > 0 ? (
                    <>
                      <DonutChart
                        slices={pieSlices}
                        size={136}
                        thickness={17}
                        centerValue={String(
                          levelCharacterCount,
                        )}
                        centerLabel="角色数"
                        unit="个角色"
                        selectedIndex={selectedSliceIndex}
                        onSelect={(index) => {
                          // 只有本次统计的等级分布才能筛选；
                          // 历史回退数据与当前明细不对应，点了无效
                          if (levelFromHistory) return;
                          const next =
                            index === null
                              ? null
                              : (levelSource[index]?.level ??
                                null);
                          setSelectedLevel(next);
                          // 选中时自动展开明细，方便直接看结果
                          if (next !== null) setShowDetail(true);
                        }}
                      />
                      <div className="mt-1 text-xs text-muted-foreground">
                        {levelFromHistory ? (
                          <>
                            按等级从高到低排列，共{' '}
                            {levelSource.length} 档（上次统计）
                          </>
                        ) : selectedLevel !== null ? (
                          <>
                            已筛选 {groupName(selectedLevel)}，再点一次取消
                          </>
                        ) : (
                          <>
                            按等级从高到低排列，共{' '}
                            {levelSource.length}{' '}
                            档，点击等级可筛选明细
                          </>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="flex h-[168px] w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-xs text-muted-foreground">
                      <span>暂无角色等级数据</span>
                      <span className="text-[11px] opacity-70">
                        点击「重新统计」后显示
                      </span>
                    </div>
                  )}
                </div>
                {history.length > 0 && (
                  <div className="sm:col-span-2">
                    <div className="mb-1 text-[11px] font-medium text-muted-foreground">
                      北京时间周日 00:00 切换周期，每期保留最后一次完整统计。
                    </div>
                    <div className="flex max-h-36 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50">
                      {history.map((entry, index) => {
                        const older = history[index + 1];
                        const diff = older
                          ? entry.amount - older.amount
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
                                {entry.orders} 张 /{' '}
                                {formatInteger(entry.shares)} 股
                                / {entry.characters} 角色
                              </span>
                            </div>
                            <span className="w-24 shrink-0 text-right font-medium tabular-nums">
                              ₵
                              {formatCurrency(entry.amount, {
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
                  </div>
                )}
              </div>
            </SectionCard>
          )}

          <SectionCard
            icon={Coins}
            title="本次统计"
            hint={
              scanTime
                ? `统计于 ${formatDateTime(scanTime, 'simple', true)}`
                : undefined
            }
          >
            {loading ? (
              <div className="flex flex-col gap-2">
                <div className="flex flex-row items-center gap-x-2 text-xs text-muted-foreground">
                  <LoaderCircle className="size-3 animate-spin" />
                  正在统计 {progress.current}/{progress.total}{' '}
                  个角色…
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-amber-500/70 transition-all"
                    style={{
                      width: `${
                        progress.total > 0
                          ? Math.min(
                              100,
                              Math.round(
                                (progress.current /
                                  progress.total) *
                                  100,
                              ),
                            )
                          : 5
                      }%`,
                    }}
                  />
                </div>
              </div>
            ) : !hasScanned ? (
              <EmptyState icon={Coins} title="尚未统计" hint="点击「重新统计」获取当前挂单" className="py-4" />
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <StatCard
                  icon={Coins}
                  label="合计金额"
                  tone="amount"
                  value={`₵${formatCurrency(total.amount, { useWUnit: true })}`}
                />
                <StatCard
                  icon={Layers}
                  label="挂单张数"
                  value={`${formatInteger(total.orders)} 张`}
                />
                <StatCard
                  icon={Package}
                  label="合计股数"
                  value={`${formatInteger(total.shares)} 股`}
                />
                <StatCard
                  icon={Users}
                  label="涉及角色"
                  value={`${formatInteger(total.characters)} 个`}
                />
              </div>
            )}
          </SectionCard>

          <SectionCard
            className="tg-bid-section"
            icon={ArrowDownUp}
            title="挂单明细"
            hint={`${selectedLevel === null ? '' : groupName(selectedLevel) + ' · '}${visibleRows.length} / ${rows.length} 张`}
            action={
              <div className="flex flex-wrap items-center gap-1">
                <Button size="sm" variant={onlyRepeated ? 'default' : 'secondary'}
                  className="h-7 text-xs" aria-pressed={onlyRepeated}
                  title="只看有多张买单的角色，按角色编号判断"
                  onClick={() => { setOnlyRepeated((value) => !value); setShowDetail(true); }}>
                  重复角色 · {repeated.size}
                </Button>
                <Button size="sm" variant={onlyBelow ? 'default' : 'secondary'}
                  className="h-7 text-xs" aria-pressed={onlyBelow}
                  onClick={() => { setOnlyBelow((value) => !value); setShowDetail(true); }}>
                  低于现价 · {cheaper.length}
                </Button>
                {(selectedLevel !== null || onlyBelow || onlyRepeated) && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs"
                    onClick={() => { setSelectedLevel(null); setOnlyBelow(false); setOnlyRepeated(false); }}
                  >
                    <X />
                    清除筛选
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs"
                  onClick={() => setShowDetail((value) => !value)}
                >
                  {showDetail ? <ChevronUp /> : <ChevronDown />}
                  {showDetail ? '收起' : '展开'}
                </Button>
              </div>
            }
          >
            {showDetail && (
              <div className="tg-orders rounded-lg border border-border/50">
                <div className="tg-order-head grid gap-x-2 rounded-t-lg border-b border-border/60 bg-muted/50 px-2 py-1.5 text-[11px] text-muted-foreground">
                  {sortButton('name', '角色')}
                  {sortButton('price', '买入价')}
                  {sortButton('current', '现价')}
                  {sortButton('amount', '股数')}
                  {sortButton('total', '总金额')}
                  <span className="text-right">操作</span>
                </div>
                {!hasScanned && !loading ? (
                  <EmptyState
                    icon={Layers}
                    title="尚未统计"
                    hint="点击上方「重新统计」开始"
                    className="m-2 border-0"
                  />
                ) : visibleRows.length === 0 && !loading ? (
                  <EmptyState
                    icon={Package}
                    title={
                      onlyBelow ? '没有低于现价的挂单' : onlyRepeated ? '没有重复挂单的角色' : selectedLevel !== null
                        ? `${groupName(selectedLevel)} 没有买入挂单`
                        : '暂无买入挂单'
                    }
                    hint={
                      selectedLevel !== null || onlyBelow || onlyRepeated
                        ? '点击上方「清除筛选」查看全部'
                        : undefined
                    }
                    className="m-2 border-0"
                  />
                ) : (
                  // 分页：DOM 里最多只有一页行数，上千张挂单也不拖慢页面。
                  <PaginatedList
                    height={288}
                    data={visibleRows}
                    resetKey={`${sortKey}-${sortDirection}-${selectedLevel ?? 'all'}-${onlyBelow}-${onlyRepeated}`}
                    renderItem={(row) => renderOrderRow(row)}
                  />
                )}
              </div>
            )}
            <div className="mt-2 text-[11px] text-muted-foreground">
              点击角色名查看买卖单。现价取自上次统计，改单会先撤销原单再重挂。
              {missingQuotes && <span className="text-amber-300"> 部分现价缺失，未参与筛选，请重新统计。</span>}
            </div>

          </SectionCard>
          <SectionCard icon={RefreshCw} title="自动补单">
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] text-muted-foreground">
                    {snapshotInfo
                      ? `基准：${formatDateTime(snapshotInfo.time, 'simple', true)}（${snapshotInfo.orders} 张）`
                      : '尚无基准，首次补单会先记录当前明细'}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={
                    !hasScanned ||
                    hasEdits ||
                    snapshotInfo?.scanTime === scanTime ||
                    loading ||
                    busy ||
                    wrongAccount ||
                    !userId ||
                    (!snapshotInfo && rows.length === 0)
                  }
                  onClick={runSnapshotReplenish}
                >
                  {replenishing ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    <RefreshCw />
                  )}
                  {hasEdits || snapshotInfo?.scanTime === scanTime ? '请先重新统计'
                    : snapshotInfo ? '根据上次明细补单' : '记录当前明细为基准'}
                </Button>
              </div>
              <fieldset disabled={loading || busy || wrongAccount} className="min-w-0">
                <AutoReplenishContent
                  orders={snapshotItems}
                  scanTime={hasEdits ? null : scanTime}
                />
              </fieldset>
            </div>
          </SectionCard>
        </div>
      </DialogContent>
    </Dialog>
  );
}
