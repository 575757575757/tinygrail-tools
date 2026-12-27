import { auctionCharacter, bidCharacter } from '@/api/user';
import { auctionValidation, readAuctionOffer, type AuctionInfo } from './auction-cost';
import { currentAccount } from './my-temples';
import { readBook } from './order-book';

export async function templeSellOrders(characterId: number) {
  const book = await readBook(characterId);
  if (!book.personalLoaded) throw new Error('无法核对我的卖单，请刷新');
  let count = 0;
  const levels = new Map<number, number>();
  for (const item of book.asks) {
    const available = Math.max(0, item.Amount - item.mine);
    if (available) levels.set(item.Price, (levels.get(item.Price) ?? 0) + available);
  }
  return Array.from(levels, ([price, shares]) => {
    count += shares;
    return { price, shares, cumulative: count };
  });
}

export type SellLevel = Awaited<ReturnType<typeof templeSellOrders>>[number];

// 盘口按卖价升序排列。逐档吃单，最后一档只计入尚需购买的股数。
export function estimateBuyCost(levels: SellLevel[], limit: number, shares: number) {
  if (!Number.isSafeInteger(shares) || shares < 1 || !Number.isFinite(limit) || limit <= 0) return null;
  let remaining = shares, cents = 0;
  for (const level of levels) {
    if (level.price > limit) break;
    const take = Math.min(remaining, level.shares);
    cents += Math.round(level.price * 100) * take;
    remaining -= take;
    if (!remaining) return cents / 100;
  }
  return null;
}

export type TempleOrder =
  | { kind: 'buy'; characterId: number; levels: SellLevel[] }
  | { kind: 'auction'; info: AuctionInfo };

export function tradeError(order: TempleOrder, price: number, shares: number) {
  if (!Number.isSafeInteger(shares) || shares < 1) return '请输入正整数股数';
  if (!Number.isFinite(price) || price <= 0 || Number(price.toFixed(2)) !== price ||
      !Number.isSafeInteger(Math.round(price * 100) * shares)) return '请核对单价和金额';
  if (order.kind === 'buy') {
    if (!order.levels.some(level => level.price === price) ||
        estimateBuyCost(order.levels, price, shares) === null) return '超过所选卖价的累计在售股数';
    return '';
  }
  if (shares > order.info.valhalla) return '超过英灵殿可拍股数';
  return auctionValidation(order.info, price, shares);
}

let sending = false;

// 每次手动确认仅提交一次，复核失败、回执超时均不重试。
export async function submitTempleOrder(owner: number, order: TempleOrder, price: number, shares: number) {
  const error = tradeError(order, price, shares);
  if (error) throw new Error(error);
  if (sending) throw new Error('正在提交，请勿重复操作');
  sending = true;
  try {
    const account = await currentAccount();
    if (account.Id !== owner) throw new Error('账号已切换，请重新查询');
    if (order.kind === 'buy') {
      const levels = await templeSellOrders(order.characterId);
      const before = estimateBuyCost(order.levels, price, shares);
      const latest = estimateBuyCost(levels, price, shares);
      if (before === null || latest === null || latest > before) {
        throw new Error('卖单已变化，股数不足或预计金额增加，请刷新后重新选择');
      }
    } else {
      const prev = order.info;
      const next = await readAuctionOffer(prev.characterId);
      if (prev.period !== next.period || prev.auctionId !== next.auctionId || prev.price !== next.price ||
          prev.quantity !== next.quantity || prev.floor !== next.floor || prev.valhalla !== next.valhalla ||
          auctionValidation(next, price, shares)) {
        throw new Error('竞拍数据已变化，请刷新后重新核对');
      }
    }
    const result = await (order.kind === 'buy'
      ? bidCharacter(order.characterId, price, shares)
      : auctionCharacter(order.info.characterId, shares, price)).catch(() => null);
    if (!result || !Number.isInteger(result.State)) throw new Error('提交结果未知，请核对委托，勿重复提交');
    if (result.State !== 0) throw new Error(result.Message || '提交失败，请检查账户');
    return order.kind === 'buy' ? '限价买单已提交，请核对成交及剩余挂单。' : '竞拍已提交，请核对本期出价。';
  } finally {
    sending = false;
  }
}
