import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LevelBadge, levelName } from '@/lib/charts';
import { ASSET_COST, castGuidepost, filterGuidepostSources, guidepostSources, type GuidepostSource } from '@/lib/guidepost';
import { checkTarget, type GuidepostTarget } from '@/lib/guidepost-market';
import { formatCurrency, formatInteger } from '@/lib/utils';
import { Layers, Target } from './icons';
import { notifyInterrupted } from './query-task';
import { PaginatedList } from './paginated-list';
import { EmptyState, SectionCard } from './ui-bits';

interface Props {
  target: GuidepostTarget;
  minimum: number;
  busy: boolean;
  lock: (busy: boolean) => void;
  finish: (message?: string, owner?: number) => void;
}

export function GuidepostPicker({ target, minimum, busy, lock, finish }: Props) {
  const [status, setStatus] = useState('正在复核现价和买单…');
  const [live, setLive] = useState<GuidepostTarget>();
  const [sources, setSources] = useState<GuidepostSource[]>([]);
  const [selected, select] = useState<GuidepostSource>();
  const [query, setQuery] = useState('');
  const [refined, setRefined] = useState(true);
  const [error, setError] = useState('');
  const submitting = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let pending = true;
    async function load() {
      const quote = await checkTarget(target.characterId, minimum, signal);
      if (signal.aborted) return;
      setLive(quote);
      setStatus('正在读取我的圣殿…');
      const list = await guidepostSources(quote.level, signal, (page, pages) =>
        setStatus('正在读取我的圣殿 ' + page + ' / ' + pages));
      if (signal.aborted) return;
      setSources(list);
      setStatus('');
    }
    load().catch(reason => {
      if (!signal.aborted) {
        setError(reason instanceof Error ? reason.message : '读取失败，请重试');
        setStatus('');
      }
    }).finally(() => { pending = false; });
    return () => {
      controller.abort();
      if (pending) notifyInterrupted(true);
    };
  }, [target, minimum]);

  async function confirm() {
    if (!selected || !live || submitting.current || error) return;
    submitting.current = true;
    lock(true);
    try {
      const result = await castGuidepost(selected, live, minimum);
      finish(result, selected.owner);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : '使用失败，请核对道具和持股');
      select(undefined);
    } finally {
      lock(false);
      submitting.current = false;
    }
  }

  const shown = filterGuidepostSources(sources, query, refined);
  return (
    <div className="tg-body" tabIndex={-1}>
      <SectionCard icon={Target} title="道标目标"
        action={<Button size="sm" variant="secondary" disabled={busy} onClick={() => finish()}>返回明细</Button>}>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <strong>{target.name}</strong><LevelBadge level={(live ?? target).level} />
          {live && <>
            <span className="tg-current">现价 ₵{formatCurrency(live.current)}</span>
            <strong className="text-primary">最高买价 ₵{formatCurrency(live.price)}</strong>
            <span>达标 {formatInteger(live.shares)} 股</span>
          </>}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          每次消耗 100 点固定资产和 1 个虚空道标，命中可得 10–100 股。每日限 5 次，剩余次数和命中由小圣杯判定。
        </p>
        {status && <p role="status" className="mt-3 text-xs text-primary">{status}</p>}
        {error && <p role="alert" className="mt-3 text-sm text-amber-300">{error}</p>}
      </SectionCard>
      {live && !status && !error && (
        <SectionCard icon={Layers} title="手动选择消耗角色" hint={shown.length + ' 个可选'}
          action={<div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" className="text-xs" variant={refined ? 'default' : 'secondary'}
              aria-pressed={refined} disabled={busy}
              onClick={() => { setRefined(value => !value); select(undefined); }}>
              精炼 +10 及以上
            </Button>
            <Input type="search" className="h-8 w-36 text-xs" aria-label="搜索消耗角色"
              placeholder="角色名或编号" disabled={busy} value={query}
              onChange={e => { setQuery(e.currentTarget.value); select(undefined); }} />
          </div>}>
          <p className="mb-2 text-xs text-muted-foreground">
            角色等级 ≥ {levelName(Math.max(0, live.level - 2))}，固定资产 ≥ 100。按距满塔差额升序，同差额优先高精炼。
          </p>
          {shown.length ? (
            <PaginatedList data={shown} height={270} resetKey={String(refined) + ':' + query} locked={busy}
              renderItem={s => (
                <button type="button" key={s.id} disabled={busy} aria-pressed={selected?.id === s.id}
                  className="tg-temple-choice" onClick={() => select(s)}>
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate">{s.name}</span><LevelBadge level={s.level} />
                  </span>
                  <span className="text-amber-300">精炼 +{s.refine}</span>
                  <span>固定 {formatInteger(s.assets)} / {formatInteger(s.capacity)}</span>
                  <strong className="text-primary">{s.missing ? '还差 ' + formatInteger(s.missing) : '已满塔'}</strong>
                </button>
              )} />
          ) : <EmptyState icon={Layers} title={sources.length ? '没有匹配的消耗角色' : '没有满足等级和固定资产要求的圣殿'}
            hint={refined && sources.length ? '关闭「精炼 +10 及以上」可查看其他符合条件的圣殿' : undefined} />}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span aria-live="polite">{selected
              ? '消耗「' + selected.name + '」固定资产 ' + formatInteger(selected.assets) + ' → ' +
                formatInteger(selected.assets - ASSET_COST) + '，目标「' + live.name + '」'
              : '选中一座圣殿后再确认消耗'}</span>
            <Button size="sm" disabled={!selected || busy} onClick={confirm}>
              <Target />{busy ? '正在复核并提交…' : '确认使用 1 个道标'}
            </Button>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
