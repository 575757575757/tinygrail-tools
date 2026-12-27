import { notifyInterrupted, QueryNotice, useQueryTask } from './query-task';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/lib/toast';
import {
  forTempleGoal, ignoreTemple, refreshTempleHolding, restoreTemple, scanTemples, templeGoals, visibleTemples,
  type TemplePlan, type TempleScan, type TempleSort,
} from '@/lib/temple-scan';
import { formatCurrency, formatInteger } from '@/lib/utils';
import { ChevronDown, ChevronUp, Layers, Package, RefreshCw, Square } from './icons';
import { OrderCharacter } from './order-book';
import { TempleTrade } from './temple-trade';
import { PaginatedList } from './paginated-list';
import { EmptyState, SectionCard, ToolHeader } from './ui-bits';

const tiers = ['升至一级', '升至二级', '升至三级'];
const columns: [TempleSort, string][] = [
  ['name', '角色'], ['capacity', '固定资产 / 上限'], ['held', '我的持股'], ['missing', '还需股数'],
  ['valhalla', '英灵殿'], ['lowest', '最低卖价'], ['shares', '在售股数'], ['gensokyo', '幻想乡'],
];

const count = (n: number | null) => n === null ? '未读取' : formatInteger(n);
function gap(rows: TemplePlan[]) {
  const unknown = rows.filter(row => row.missing === null).length;
  if (unknown === rows.length && unknown) return '持股未读取';
  const known = rows.reduce((sum, row) => sum + (row.missing ?? 0), 0);
  return (unknown ? '已知需 ' : '需 ') + formatInteger(known) + ' 股';
}

function TempleResults({ scan, busy, lock, update, restore }: {
  restore: (id: number) => void;
  scan: TempleScan; busy: boolean; lock: (value: boolean) => void; update: (next: TempleScan) => void;
}) {
  const grouped = useMemo(() => templeGoals.map(goal => forTempleGoal(scan.rows, goal)), [scan]);
  const [tower, setTower] = useState(() => Math.max(0, grouped.findIndex(rows => rows.length > 0)));
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<TempleSort>('missing');
  const [desc, setDesc] = useState(true);
  const [expanded, expand] = useState<number>();
  const [showIgnored, setShowIgnored] = useState(false);

  function ignore(id: number) {
    if (busy) return;
    try {
      update(ignoreTemple(scan, id));
      if (expanded === id) expand(undefined);
    } catch (reason) {
      toast.error(reason instanceof Error ? reason.message : '忽略失败');
    }
  }

  const visible = useMemo(() => visibleTemples(grouped[tower], query, sort, desc),
    [grouped, tower, query, sort, desc]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
        <span>已检查 {formatInteger(scan.checked)} 座圣殿 · 仅列出上限低于目标的角色</span>
        {scan.ignored.length > 0 && <Button type="button" variant="secondary" size="sm" className="h-7 text-xs"
          disabled={busy} aria-expanded={showIgnored} onClick={() => setShowIgnored(!showIgnored)}>
          已忽略 {scan.ignored.length} {showIgnored ? <ChevronUp /> : <ChevronDown />}
        </Button>}
        <span>账号 #{scan.owner} · {new Date(scan.at).toLocaleTimeString('zh-CN', { hour12: false })}</span>
      </div>
      {showIgnored && scan.ignored.length > 0 && <SectionCard icon={Layers} title="已忽略的角色"
        hint="所有等级共用，恢复时只查询该角色">
        <PaginatedList data={scan.ignored} height={180} locked={busy} renderItem={row => (
          <div key={row.characterId} className="flex items-center gap-2 border-t border-border/40 py-1 text-xs">
            <span className="truncate font-medium">{row.name}</span>
            <span className="text-muted-foreground">#{row.characterId}</span>
            <Button type="button" size="sm" variant="secondary" className="ml-auto h-7 text-xs" disabled={busy}
              aria-label={`恢复 ${row.name}`} onClick={() => restore(row.characterId)}>恢复</Button>
          </div>
        )} />
      </SectionCard>}
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="选择目标等级">
        {tiers.map((label, index) => (
          <button type="button" key={label} className="tg-temple-tier" aria-pressed={index === tower} disabled={busy}
            onClick={() => { setTower(index); expand(undefined); }}>
            <span>{label}<strong>{count(templeGoals[index])} 点</strong></span>
            <small>{formatInteger(grouped[index].length)} 座 · {gap(grouped[index])}</small>
          </button>
        ))}
      </div>
      {scan.ignoreUnavailable && <QueryNotice message="无法读取忽略名单，本次显示全部符合条件的角色。请检查浏览器本地存储。" />}
      {scan.partial > 0 && <p role="status" className="text-xs text-amber-300">
        {scan.limited && '小圣杯已限流，已停止后续请求。'}{scan.partial} 个角色的持股或卖单未读全，请稍后重新查询。
      </p>}
      <SectionCard icon={Layers} title={tiers[tower] + '明细'} hint={visible.length + ' 座 · ' + gap(visible)}
        action={<Input disabled={busy} type="search" className="h-8 w-40 text-xs" placeholder="角色名或编号" aria-label="搜索建塔角色"
          value={query} onChange={e => { setQuery(e.currentTarget.value); expand(undefined); }} />}>
        {visible.length ? <>
          <p className="mb-2 text-xs text-muted-foreground">
            还需股数只扣除可用活股。补至上限每股恢复 2 点，提升上限每股 1 点。点击角色名可买入或竞拍。
          </p>
          <div className="rounded-lg border border-border/50">
            <div className="tg-temple-grid tg-temple-head rounded-t-lg bg-muted/50">
              {columns.map(([key, label]) => (
                <button type="button" key={key} disabled={busy} className={key === sort ? 'text-primary' : 'hover:text-foreground'}
                  onClick={() => {
                    setDesc(key === sort ? !desc : key !== 'name' && key !== 'lowest');
                    setSort(key);
                    expand(undefined);
                  }}>
                  {label}{key === sort && (desc ? <ChevronDown className="size-3" /> : <ChevronUp className="size-3" />)}
                </button>
              ))}
            </div>
            <PaginatedList data={visible} height={455} locked={busy} resetKey={[tower, query, sort, desc].join(':')}
              renderItem={row => (
                <div key={row.characterId} className="border-t border-border/40 hover:bg-muted/30">
                  <div className="tg-temple-grid tg-temple-row">
                    <div className="min-w-0 text-left">
                      <OrderCharacter characterId={row.characterId} name={row.name} level={row.level} detail="卖单买入和英灵殿拍卖"
                        expanded={expanded === row.characterId}
                        onToggle={() => { if (!busy) expand(expanded === row.characterId ? undefined : row.characterId); }} />
                      <div className="ml-4 flex items-center gap-2 text-[11px] text-muted-foreground">
                        <span>#{row.characterId}</span>
                        <button type="button" className="hover:text-primary hover:underline" disabled={busy || scan.ignoreUnavailable}
                          title="所有等级均忽略，后续查询跳过该角色" aria-label={`忽略 ${row.name}`}
                          onClick={() => ignore(row.characterId)}>忽略</button>
                      </div>
                    </div>
                    <div data-label="固定资产 / 上限">
                      {count(row.assets)} <span className="text-muted-foreground">/ {count(row.capacity)}</span>
                      <Progress className="mt-1 h-1" value={row.capacity} max={row.goal} aria-label="上限达到目标的进度" />
                    </div>
                    <span data-label="我的持股">{count(row.held)}
                      {row.available !== null && <small className="block text-muted-foreground">可用 {count(row.available)}</small>}
                    </span>
                    <strong data-label="还需股数" className="text-primary">{row.missing === null ? '待核对' : count(row.missing)}
                      <small className="block font-normal text-muted-foreground">补 {count(row.restore)} ＋ 升 {count(row.upgrade)}</small>
                    </strong>
                    <span data-label="英灵殿">{count(row.valhalla)}</span>
                    <span data-label="最低卖价" className="tg-current">{row.shares === null ? '未读取' :
                      row.lowest === null ? '无报价' : '₵' + formatCurrency(row.lowest)}</span>
                    <span data-label="在售股数">{count(row.shares)}
                      {row.unpriced > 0 && <small className="block text-muted-foreground">冰山 {count(row.unpriced)}</small>}
                    </span>
                    <span data-label="幻想乡">{count(row.gensokyo)}</span>
                  </div>
                  {expanded === row.characterId && <TempleTrade row={row} owner={scan.owner} busy={busy} lock={lock}
                    refreshHolding={async () => update(await refreshTempleHolding(scan, row.characterId))} />}
                </div>
              )} />
          </div>
        </> : <EmptyState icon={Package} title={query ? '没有匹配的角色' : '没有上限低于该目标的塔'} />}
      </SectionCard>
    </>
  );
}

export function TempleDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [scan, setScan] = useState<TempleScan>();
  const [busy, lock] = useState(false);
  const { progress, setProgress, notice, setNotice, start, finish, interrupt } =
    useQueryTask<{ label: string; done: number; total: number; restoring?: boolean }>(open, !!scan);

  async function restore(id: number) {
    if (!scan || busy) return;
    const signal = start({ label: '正在恢复角色…', done: 0, total: 0, restoring: true });
    if (!signal) return;
    try {
      const next = await restoreTemple(scan, id, signal);
      if (!signal.aborted) setScan(next);
    } catch (reason) {
      if (!signal.aborted) setNotice(reason instanceof Error ? reason.message : '恢复失败');
    } finally {
      finish(signal);
    }
  }

  async function run() {
    if (busy) return;
    const signal = start({ label: '正在读取我的圣殿…', done: 0, total: 0 });
    if (!signal) return;
    try {
      const result = await scanTemples(signal, (stage, done, total) => {
        if (signal.aborted) return;
        setProgress(stage === 'temples'
          ? { label: `正在读取圣殿 · 第 ${done} / ${total} 页`, done: 0, total: 0 }
          : { label: '正在查询角色', done, total });
      });
      if (signal.aborted) return;
      if (result.limited) {
        if (scan) return setNotice(notifyInterrupted(true, true));
        toast.info('查询已中断，小圣杯已限流，仅显示已读取的数据');
      }
      setScan(result);
    } catch (reason) {
      if (signal.aborted) return;
      const message = (reason instanceof Error ? reason.message : '查询失败') + (scan ? '，已保留上一次结果' : '');
      setNotice(message);
      toast.error(message);
    } finally {
      finish(signal);
    }
  }

  return (
    <Dialog open={open} onOpenChange={value => {
      if (busy) return;
      if (!value) interrupt();
      onOpenChange(value);
    }}>
      <DialogContent data-tool="temple" aria-label="建塔补充" className="sm:max-w-5xl">
        <ToolHeader icon={Package} title="建塔补充" description="按固定资产上限筛选目标等级，计算补充和升级所需的股数。">
          <div className="tg-actions">
            {progress ? <Button size="sm" variant="secondary" onClick={interrupt}><Square />中断查询</Button> :
              <Button size="sm" disabled={busy} onClick={run}><RefreshCw />{scan ? '重新查询' : '查询我的塔'}</Button>}
          </div>
        </ToolHeader>
        <div className="tg-body">
          <QueryNotice message={notice} />
          {progress ? <div className="grid gap-2 text-xs text-muted-foreground">
            <span>{progress.label} {progress.total > 0 && progress.done + ' / ' + progress.total}</span>
            {progress.total > 0 && <Progress aria-label="已查询角色数" value={progress.done} max={progress.total} />}
          </div> : null}
          {scan ? <div className="contents" style={progress && !progress.restoring ? { display: 'none' } : undefined}>
            <TempleResults key={scan.at} scan={scan} busy={busy || !!progress} lock={lock} update={setScan} restore={restore} />
          </div> : !progress &&
            <EmptyState icon={Layers} title="点击「查询我的塔」查看升级所需股数"
              hint="查询仅读取数据，买入和竞拍需手动确认。" />}
        </div>
      </DialogContent>
    </Dialog>
  );
}
