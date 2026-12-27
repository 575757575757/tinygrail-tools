import { getCharacterDepth } from '@/api/character';
import { getUserTrading } from '@/api/user';

export const hasQuote = (price?: number | null): price is number =>
  typeof price === 'number' && Number.isFinite(price) && price > 0;

export const belowMarket = (row: { price: number; current?: number | null }) =>
  hasQuote(row.current) && row.price < row.current;

export interface Quote {
  Price: number;
  Amount: number;
  Type?: number;
}

export function repeatedCharacters(rows: { characterId: number }[]) {
  const seen = new Set<number>();
  const repeated = new Set<number>();
  for (const { characterId } of rows) {
    if (seen.has(characterId)) repeated.add(characterId);
    seen.add(characterId);
  }
  return repeated;
}

export interface MarketQuote extends Quote {
  mine: number;
}

// 同一方向、价格、委托类型合并。个人股数只用于标记，不能再次计入市场总量。
function priceLevels(quotes: Quote[]) {
  const levels = new Map<string, Quote>();
  for (const item of quotes) {
    if (!hasQuote(item.Price) || !Number.isSafeInteger(item.Amount) || item.Amount <= 0) continue;
    const key = `${item.Price}:${item.Type ?? 0}`;
    const existing = levels.get(key);
    if (existing) existing.Amount += item.Amount;
    else levels.set(key, { ...item });
  }
  return levels;
}

function marketSide(depth: Quote[], orders: Quote[], direction: number): MarketQuote[] {
  const personal = priceLevels(orders);
  return Array.from(priceLevels(depth), ([key, quote]) => ({
    ...quote, mine: personal.get(key)?.Amount ?? 0,
  })).sort((a, b) => direction * (a.Price - b.Price));
}

export async function readBook(characterId: number) {
  const [market, personal] = await Promise.all([
    getCharacterDepth(characterId), getUserTrading(characterId).catch(() => null),
  ]);
  if (market.State !== 0 || !Array.isArray(market.Value?.Bids) || !Array.isArray(market.Value?.Asks)) {
    throw new Error(market.Message || '读取买卖单失败');
  }
  const mine = personal?.State === 0 && Array.isArray(personal.Value?.Bids) &&
    Array.isArray(personal.Value?.Asks) ? personal.Value : null;
  return {
    bids: marketSide(market.Value.Bids, mine?.Bids ?? [], -1),
    asks: marketSide(market.Value.Asks, mine?.Asks ?? [], 1),
    personalLoaded: mine !== null,
  };
}
