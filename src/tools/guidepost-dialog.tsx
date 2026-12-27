import { notifyInterrupted, QueryNotice, useQueryTask } from './query-task';
import { useEffect, useMemo, useState } from 'react';
import { getUserAssets } from '@/api/user';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ComboChart, DonutChart, groupLevels, groupName, levelColor, levelGroup } from '@/lib/charts';
import { guidepostKey, guidepostWeeks, type GuidepostWeek } from '@/lib/guidepost-history';
import { MarketLimitError, scanGuidepostMarket, type GuidepostTarget, type MarketScan } from '@/lib/guidepost-market';
import { hasQuote } from '@/lib/order-book';
import { toast } from '@/lib/toast';
import { formatCurrency, formatInteger } from '@/lib/utils';
import { GuidepostPicker } from './guidepost-picker';
import { ChevronDown, ChevronUp, Coins, Layers, Search, Square, Target, Users } from './icons';
import { OrderBook, OrderCharacter } from './order-book';
import { PaginatedList } from './paginated-list';
import { EmptyState, SectionCard, StatCard, ToolHeader } from './ui-bits';

const PRICE_KEY = 'tinygrail-magic:guidepost-price';
const money = (value: number) => '₵' + formatCurrency(value);
const time = (at: number) => new Date(at).toLocaleTimeString('zh-CN', { hour12: false });
const columns = [
  ['name', '角色'], ['current', '现价'], ['price', '最高买价'], ['shares', '达标股数'], ['total', '达标金额'],
] as const;
type SortKey = typeof columns[number][0];

function GuidepostTrend({ weeks }: { weeks: GuidepostWeek[] | null | undefined }) {
  const current = weeks?.[weeks.length - 1];
  return (
    <SectionCard icon={Coins} title="道标每周收获" hint="周日 00:00 起 · 北京时间">
      {current && <div className="mb-1 flex flex-wrap items-center gap-2 text-xs tabular-nums">
        <span className="text-muted-foreground">本周</span>
        <strong className="text-primary">{money(current.cents / 100)}</strong>
        <strong className="text-sky-400">{formatInteger(current.shares)} 股</strong>
      </div>}
      <ComboChart values={weeks?.map(w => w.cents / 100) ?? []}
        barValues={weeks?.map(w => w.shares) ?? []} labels={weeks?.map(w => w.week)}
        lineColor="#66dfc2" barColor="#60a5fa" height={124}
        lineLabel="获得价值" barLabel="获得股数" formatValue={money}
        formatTick={n => '₵' + formatCurrency(n, { useWUnit: true })}
        barFormatValue={n => formatInteger(n) + ' 股'} barFormatTick={n => formatInteger(n)}
        emptyText={weeks === undefined ? '正在读取周统计…' : weeks === null
          ? '暂时无法读取周统计，请检查登录状态和本地存储' : '首次成功使用道标后显示每周收获'} />
      <p className="mt-1 text-center text-[11px] text-muted-foreground">
        仅统计本机道标记录，按使用时最高买价估值
      </p>
    </SectionCard>
  );
}

function GuidepostResults({ scan, disabled, pick, weeks }: {
  scan: MarketScan;
  disabled: boolean;
  pick: (row: GuidepostTarget) => void;
  weeks: GuidepostWeek[] | null | undefined;
}) {
  const { rows } = scan;
  const [level, setLevel] = useState<number | null>(null);
  const [expanded, expand] = useState<number>();
  const [sort, setSort] = useState<SortKey>('price');
  const [desc, setDesc] = useState(true);
  const levels = useMemo(() => groupLevels(rows.map(r => ({ level: r.level, count: 1 }))), [rows]);
  const visible = useMemo(() => rows.filter(row => level === null || levelGroup(row.level) === level)
    .sort((a, b) => (desc ? -1 : 1) * (sort === 'name'
      ? a.name.localeCompare(b.name, 'zh-CN') : a[sort] - b[sort])), [rows, sort, desc, level]);
  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard icon={Layers} label="市场角色" value={formatInteger(scan.marketSize)} hint={'行情 ' + time(scan.at)} />
        <StatCard icon={Users} label="现价达标" value={formatInteger(scan.candidates)} tone="info" />
        <StatCard icon={Target} label="双价达标" value={formatInteger(rows.length)} tone="success" />
        <StatCard icon={Coins} label="最高买价" value={rows.length ? money(rows[0].price) : '—'} tone="amount" />
      </div>
      {scan.failed > 0 && <p role="alert" className="text-xs text-amber-300">
        {scan.failed} 个角色的买单读取失败，等级分布和明细仅含已核实的结果。
      </p>}
      {!rows.length ? <>
        <GuidepostTrend weeks={weeks} />
        <EmptyState icon={Search} title={'未找到现价与买价均达到 ' + money(scan.minimum) + ' 的角色'} />
      </> : <>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <GuidepostTrend weeks={weeks} />
          <SectionCard icon={Layers} title="角色等级分布" hint="点击筛选明细">
            <DonutChart slices={levels.map(l => ({ label: groupName(l.level), color: levelColor(l.level), value: l.count }))}
              size={128} thickness={16} centerLabel="角色数" centerValue={String(rows.length)} unit="个角色"
              selectedIndex={level === null ? null : levels.findIndex(l => l.level === level)}
              onSelect={i => { setLevel(i === null ? null : levels[i].level); expand(undefined); }} />
          </SectionCard>
        </div>
        <SectionCard icon={Target} title="高价买单" hint={money(scan.minimum) + ' 起 · ' + visible.length + ' 个角色'}
          action={level !== null && <Button size="sm" variant="secondary" onClick={() => setLevel(null)}>
            {groupName(level)} · 清除筛选
          </Button>}>
          <p className="mb-2 text-xs text-muted-foreground">股数与金额汇总所有达标买档。点击角色名查看实时盘口。</p>
          <div className="tg-orders rounded-lg border border-border/50">
            <div className="tg-order-head rounded-t-lg border-b border-border/60 bg-muted/50">
              {columns.map(([key, label]) => (
                <button type="button" key={key} onClick={() => {
                  setDesc(key === sort ? !desc : key !== 'name');
                  setSort(key);
                  expand(undefined);
                }} className={'flex items-center gap-0.5 hover:text-foreground ' + (key === sort ? 'text-primary' : '')}>
                  {label}{key === sort && (desc ? <ChevronDown className="size-3" /> : <ChevronUp className="size-3" />)}
                </button>
              ))}
              <span>操作</span>
            </div>
            <PaginatedList data={visible} height={365} resetKey={sort + desc + ':' + level}
              renderItem={row => (
                <div key={row.characterId} className="border-b border-border/40 last:border-0 hover:bg-muted/30">
                  <div className="tg-order-row">
                    <OrderCharacter {...row} expanded={expanded === row.characterId}
                      onToggle={() => expand(expanded === row.characterId ? undefined : row.characterId)} />
                    <span className="tg-current">{money(row.current)}</span>
                    <strong className="text-primary" title={'盘口读取时间 ' + time(row.checkedAt)}>{money(row.price)}</strong>
                    <span>{formatInteger(row.shares)}</span>
                    <span title={money(row.total)}>₵{formatCurrency(row.total, { useWUnit: true })}</span>
                    <Button size="sm" variant="secondary" className="h-7 px-2 text-xs text-primary" disabled={disabled}
                      onClick={() => pick(row)}><Target className="size-3" />道标</Button>
                  </div>
                  {expanded === row.characterId && <OrderBook characterId={row.characterId} />}
                </div>
              )} />
          </div>
        </SectionCard>
      </>}
    </>
  );
}

export function GuidepostDialog({ open, onOpenChange }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [price, setPrice] = useState(() => {
    try { return localStorage.getItem(PRICE_KEY) ?? ''; } catch { return ''; }
  });
  const [scan, setScan] = useState<MarketScan>();
  const { progress, setProgress, notice, setNotice, start, finish, interrupt } =
    useQueryTask<{ done: number; total: number }>(open, !!scan);
  const [target, pick] = useState<GuidepostTarget>();
  const [busy, lock] = useState(false);
  const [owner, setOwner] = useState<number | null>();
  const [weeks, setWeeks] = useState<GuidepostWeek[] | null>();
  const minimum = Number(price);

  useEffect(() => {
    if (!open) {
      setOwner(undefined);
      setWeeks(undefined);
      return;
    }
    let active = true;
    getUserAssets().then(me => {
      if (active) setOwner(id => id ?? (me.State === 0 ? me.Value?.Id || null : null));
    }).catch(() => { if (active) setOwner(id => id ?? null); });
    return () => { active = false; };
  }, [open]);

  useEffect(() => {
    if (!open || owner === undefined) return;
    if (!owner) { setWeeks(null); return; }
    const refresh = () => setWeeks(guidepostWeeks(owner));
    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === guidepostKey(owner)) refresh();
    };
    refresh();
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', refresh);
    };
  }, [open, owner]);

  async function run() {
    if (!hasQuote(minimum)) return;
    const signal = start({ done: 0, total: 0 });
    if (!signal) return;
    try {
      const result = await scanGuidepostMarket(minimum, signal, (done, total) => {
        if (!signal.aborted) setProgress({ done, total });
      });
      if (signal.aborted) return;
      setScan(result);
      try { localStorage.setItem(PRICE_KEY, price); } catch { /* 仅本页记忆 */ }
    } catch (reason) {
      if (signal.aborted) return;
      if (reason instanceof MarketLimitError) return setNotice(notifyInterrupted(!!scan, true));
      const message = (reason instanceof Error ? reason.message : '扫描失败') + (scan ? '，已保留上一次结果' : '');
      setNotice(message);
      toast.error(message);
    } finally {
      finish(signal);
    }
  }

  return (
    <Dialog open={open} onOpenChange={next => {
      if (busy) return;
      if (!next) interrupt();
      pick(undefined);
      onOpenChange(next);
    }}>
      <DialogContent data-tool="guidepost" aria-label="虚空道标" className="sm:max-w-4xl">
        <ToolHeader icon={Target} title="虚空道标" description="先筛全市场现价，再逐个核对最高买价。两项均须达到同一门槛。" />
        {target && scan && <GuidepostPicker target={target} minimum={scan.minimum} busy={busy} lock={lock}
          finish={(message, account) => {
            pick(undefined);
            if (account) {
              setOwner(account);
              setWeeks(guidepostWeeks(account));
            }
            if (message) {
              toast.success(message);
              setNotice(message);
            }
          }} />}
        <div className="tg-body" style={target ? { display: 'none' } : undefined}>
          <form className="flex flex-wrap items-center gap-2" onSubmit={event => { event.preventDefault(); void run(); }}>
            <label htmlFor="tg-price-floor" className="text-sm font-medium">最低价 ₵</label>
            <Input id="tg-price-floor" className="h-8 min-w-20 flex-1" type="number" inputMode="decimal" step="any" min="0"
              placeholder="输入单价" required value={price} disabled={!!progress}
              onChange={event => setPrice(event.currentTarget.value)} />
            {progress ? (
              <Button key="stop" type="button" size="sm" variant="secondary" onClick={interrupt}><Square />中断查询</Button>
            ) : (
              <Button key="run" type="submit" size="sm" disabled={!hasQuote(minimum)}><Search />{scan ? '重新扫描' : '开始扫描'}</Button>
            )}
          </form>
          <QueryNotice message={notice} />
          {progress ? <div className="grid gap-2 text-xs text-muted-foreground">
            {progress.total ? <>
              正在核对买单 {progress.done} / {progress.total}
              <Progress value={progress.done} max={progress.total} />
            </> : '正在读取全市场角色现价…'}
          </div> : scan ? <>
            {scan.minimum !== minimum && <p className="text-xs text-amber-300">价格已改，重新扫描后生效。</p>}
            <GuidepostResults key={scan.at} scan={scan} disabled={scan.minimum !== minimum} pick={pick} weeks={weeks} />
          </> : <>
            <GuidepostTrend weeks={weeks} />
            <EmptyState icon={Target} title="输入最低价，查找高价买单"
              hint="扫描只读取行情。使用道标前需要手选消耗角色并确认。" />
          </>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
