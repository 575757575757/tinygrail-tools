import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { readAuctionOffer, type AuctionInfo } from '@/lib/auction-cost';
import { estimateBuyCost, submitTempleOrder, templeSellOrders, tradeError, type SellLevel, type TempleOrder } from '@/lib/temple-trade';
import type { TemplePlan } from '@/lib/temple-scan';
import { formatCurrency, formatInteger } from '@/lib/utils';
import { RefreshCw } from './icons';

const money = (value: number) => '₵' + formatCurrency(value);

function orderCost(order: TempleOrder, price: number, amount: number) {
  if (order.kind === 'auction') return '合计 ' + money(price * amount);
  const estimate = estimateBuyCost(order.levels, price, amount);
  if (estimate === null) return '可买股数不足';
  const ceiling = Math.round(price * 100) * amount / 100;
  return '预计 ' + money(estimate) + (estimate < ceiling ? ' · 限价上限 ' + money(ceiling) : '');
}

interface Props {
  row: TemplePlan;
  owner: number;
  busy: boolean;
  lock: (busy: boolean) => void;
  refreshHolding: () => Promise<void>;
}

export function TempleTrade(props: Props) {
  const { row, busy } = props;
  const [revision, refresh] = useState(0);
  return (
    <div className="tg-book">
      <div className="tg-book-tabs flex-wrap">
        <strong>目标 {formatInteger(row.goal)} 点</strong>
        <span>补至上限 {formatInteger(row.restore)} 股 ＋ 提升上限 {formatInteger(row.upgrade)} 股</span>
        <button type="button" disabled={busy} className="ml-auto flex items-center gap-1"
          onClick={async () => {
            props.lock(true);
            try {
              await props.refreshHolding();
              refresh(n => n + 1);
            } finally { props.lock(false); }
          }}><RefreshCw className="size-3" />刷新</button>
      </div>
      <p className="mb-2 text-muted-foreground">
        {row.missing === null || row.available === null ? '持股未读取，请核对后手动填写股数。' :
          '扣除可用活股 ' + formatInteger(row.available) + ' 股后，还需 ' + formatInteger(row.missing) + ' 股。'}
        买入和竞拍只提交委托，不会自动献祭。
      </p>
      <TradePanel key={revision} {...props} />
    </div>
  );
}

function TradePanel({ row, owner, busy, lock, refreshHolding }: Props) {
  const [asks, setAsks] = useState<SellLevel[]>();
  const [auction, setAuction] = useState<AuctionInfo>();
  const [askStatus, setAskStatus] = useState('正在读取卖单…');
  const [auctionStatus, setAuctionStatus] = useState('正在读取本期竞拍…');
  const [choice, choose] = useState<SellLevel>();
  const [buyAmount, setBuyAmount] = useState('');
  const [bidAmount, setBidAmount] = useState('');
  const [bidPrice, setBidPrice] = useState('');
  const [review, setReview] = useState<{ order: TempleOrder; price: number; amount: number }>();
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const id = row.characterId;
  const needed = row.missing ?? 0;

  useEffect(() => {
    let active = true;
    templeSellOrders(id).then(levels => {
      if (!active) return;
      setAsks(levels);
      if (!levels.length) setAskStatus('暂无可直接买入的卖单');
      else {
        choose(levels[0]);
        setBuyAmount(needed ? String(Math.min(needed, levels[0].cumulative)) : '');
      }
    }).catch(e => { if (active) setAskStatus(e.message); });
    readAuctionOffer(id).then(info => {
      if (!active) return;
      setAuction(info);
      setBidPrice(String(info.price || info.floor || ''));
      setBidAmount(String(info.quantity || Math.min(needed, info.valhalla) || ''));
    }).catch(e => { if (active) setAuctionStatus(e.message); });
    return () => { active = false; };
  }, [id, needed]);

  async function submit() {
    if (!review || busy || sending.current) return;
    sending.current = true;
    lock(true);
    try {
      setNotice(await submitTempleOrder(owner, review.order, review.price, review.amount));
      if (review.order.kind === 'buy') await refreshHolding();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : '请核对提交结果');
    } finally {
      setReview(undefined);
      lock(false);
      sending.current = false;
    }
  }

  function preview(order: TempleOrder, price: number, amount: number) {
    const invalid = tradeError(order, price, amount);
    return (
      <div className="flex flex-wrap items-center justify-between gap-1">
        <span>{invalid || orderCost(order, price, amount)}</span>
        <Button type="button" size="sm" disabled={!!invalid} onClick={() => setReview({ order, price, amount })}>
          {order.kind === 'buy' ? '核对买入' : order.info.auctionId ? '核对改拍' : '核对竞拍'}
        </Button>
      </div>
    );
  }

  return <>
    <fieldset className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2" disabled={busy || !!notice || !!review}>
      <section className="tg-trade-side">
        <strong>卖单买入</strong>
        {choice && asks ? <>
          <div className="grid grid-cols-3"><span>限价</span><span>本档</span><span>累计可买</span></div>
          <div className="max-h-28 overflow-y-auto">
            {asks.map(level => <button type="button" key={level.price} aria-pressed={choice.price === level.price}
              className="tg-ask-tier" onClick={() => {
                choose(level);
                setBuyAmount(needed ? String(Math.min(needed, level.cumulative)) : '');
              }}>
              <span>{money(level.price)}</span><span>{formatInteger(level.shares)}</span>
              <span>{formatInteger(level.cumulative)}</span>
            </button>)}
          </div>
          <label>按 ≤ {money(choice.price)} 买入（股）
            <Input type="number" min="1" step="1" max={choice.cumulative} value={buyAmount}
              onChange={e => setBuyAmount(e.currentTarget.value)} />
          </label>
          {preview({ kind: 'buy', characterId: id, levels: asks }, choice.price, Number(buyAmount))}
        </> : <span>{askStatus}</span>}
      </section>
      <section className="tg-trade-side">
        <strong>英灵殿拍卖</strong>
        {auction ? <>
          <div>底价 {money(auction.floor)} · 可拍 {formatInteger(auction.valhalla)} 股</div>
          <div>本期 {auction.users} 人竞拍 · 共 {formatInteger(auction.demand)} 股</div>
          <div>{auction.auctionId ? '我的出价 ' + money(auction.price) + ' × ' + formatInteger(auction.quantity) + ' 股' : '本期尚未出价'}</div>
          <div className="grid grid-cols-2 gap-2">
            <label>出价（CC）<Input type="number" step="0.01" min={auction.floor || 0.01}
              value={bidPrice} onChange={e => setBidPrice(e.currentTarget.value)} /></label>
            <label>数量（股）<Input type="number" step="1" min="1" max={auction.valhalla}
              value={bidAmount} onChange={e => setBidAmount(e.currentTarget.value)} /></label>
          </div>
          {preview({ kind: 'auction', info: auction }, Number(bidPrice), Number(bidAmount))}
        </> : <span>{auctionStatus}</span>}
      </section>
    </fieldset>
    {review && <div className="mt-3 flex flex-wrap items-center gap-2 text-amber-300">
      <span>{row.name} · {review.order.kind === 'buy' ? '限价买入' : review.order.info.auctionId ? '修改竞拍' : '首次竞拍'}
        {' '}{money(review.price)} × {formatInteger(review.amount)} 股，{orderCost(review.order, review.price, review.amount)}。
        {review.order.kind === 'buy' ? '未成交部分可能转为挂单。' :
          review.order.info.auctionId ? '将覆盖原出价，周六降低总额可能产生手续费。' : '以拍卖结算结果为准。'}</span>
      <Button size="sm" variant="ghost" disabled={busy} onClick={() => setReview(undefined)}>取消</Button>
      <Button size="sm" disabled={busy} onClick={submit}>{busy ? '提交中…' : review.order.kind === 'buy' ? '确认买入' : '确认竞拍'}</Button>
    </div>}
    {notice && <div role="status" className="mt-2 text-amber-300">{notice} 再次操作前请刷新。</div>}
  </>;
}
