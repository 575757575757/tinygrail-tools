import {
  getCharacterDepth, getCharacterDetail, getRecentCharacters, type CharacterDetail,
} from '@/api/character';
import { hasQuote } from './order-book';
import { scanMarketItems } from './rate-limit';

export class MarketLimitError extends Error {}

export interface GuidepostTarget {
  characterId: number;
  name: string;
  level: number;
  current: number;
  price: number;
  shares: number;
  total: number;
  checkedAt: number;
}

type Character = Pick<CharacterDetail, 'Id' | 'Name' | 'Level' | 'Current'>;

function checkPrice(minimum: number) {
  if (!hasQuote(minimum)) throw new Error('请输入大于 0 的价格');
}

// 最近活跃列表按交易动态排序，分页期间角色会换页，尾页不足整页也可能报错。
// 先读总数，再用同一份全量快照筛选，避免漏掉后排角色和 ST。
async function marketSnapshot(signal: AbortSignal) {
  const first = await getRecentCharacters(1, 1, { signal });
  const count = first.Value?.TotalItems;
  if (first.State !== 0 || !Number.isSafeInteger(count) || count < 1) {
    throw new Error(first.Message || '无法获取市场角色总数');
  }
  signal.throwIfAborted();
  const response = await getRecentCharacters(1, count, { timeout: 45000, signal });
  const items = response.Value?.Items;
  if (response.State !== 0 || response.Value?.TotalItems !== count ||
      !Array.isArray(items) || items.length !== count ||
      items.some(c => !Number.isSafeInteger(c.Id) || c.Id <= 0 || !Number.isFinite(c.Current) ||
        !Number.isSafeInteger(c.Level) || c.Level < 0) || new Set(items.map(c => c.Id)).size !== count) {
    throw new Error(response.Message || '全市场行情不完整或角色数量有变，请重新扫描');
  }
  return items;
}

async function readTarget(character: Character, minimum: number, signal?: AbortSignal) {
  const depth = await getCharacterDepth(character.Id, signal);
  if (depth.State !== 0 || !Array.isArray(depth.Value?.Bids)) {
    throw new Error(depth.Message || '读取买单失败');
  }
  let price = 0, shares = 0, cents = 0;
  for (const bid of depth.Value.Bids) {
    if (!hasQuote(bid.Price) || bid.Price < minimum ||
        !Number.isSafeInteger(bid.Amount) || bid.Amount <= 0) continue;
    price = Math.max(price, bid.Price);
    shares += bid.Amount;
    cents += Math.round(bid.Price * 100) * bid.Amount;
  }
  if (!shares) return null;
  return {
    characterId: character.Id, name: character.Name || '#' + character.Id,
    current: character.Current, level: character.Level, price, shares,
    total: cents / 100, checkedAt: Date.now(),
  };
}

export async function checkTarget(id: number, minimum: number, signal?: AbortSignal) {
  checkPrice(minimum);
  const response = await getCharacterDetail(id, signal);
  const c = response.Value;
  if (response.State !== 0 || c?.Id !== id || !('Current' in c) ||
      !Number.isSafeInteger(c.Level) || c.Level < 0 || !hasQuote(c.Current)) {
    throw new Error(response.Message || '无法确认目标角色行情，请重新扫描');
  }
  if (c.Current < minimum) throw new Error('角色现价已低于门槛，请重新扫描');
  const target = await readTarget(c, minimum, signal);
  if (!target) throw new Error('已无符合门槛的买单，请重新扫描');
  return target;
}

export async function scanGuidepostMarket(minimum: number, signal: AbortSignal,
  progress: (done: number, total: number) => void) {
  checkPrice(minimum);
  const market = await marketSnapshot(signal);
  const at = Date.now();
  const candidates = market.filter(c => c.Current >= minimum).sort((a, b) => b.Current - a.Current);
  const rows: GuidepostTarget[] = [];
  let done = 0, failed = 0;
  progress(0, candidates.length);
  const rateLimited = await scanMarketItems(candidates.length, signal, async index => {
    const row = await readTarget(candidates[index], minimum, signal);
    if (row) rows.push(row);
  }, (_, ok) => {
    if (!ok) failed++;
    progress(++done, candidates.length);
  });
  if (rateLimited) throw new MarketLimitError('小圣杯已限流，请稍后再试');
  if (failed && failed === candidates.length) throw new Error('所有盘口读取失败，请稍后重试');
  rows.sort((a, b) => b.price - a.price || b.shares - a.shares || a.characterId - b.characterId);
  return { rows, at, minimum, marketSize: market.length, candidates: candidates.length, failed };
}

export type MarketScan = Awaited<ReturnType<typeof scanGuidepostMarket>>;
