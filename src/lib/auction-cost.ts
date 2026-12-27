import { auctionPeriod, latestPerWeek } from './weekly-history';
import {
  type AuctionItem, getUserAuctions, getAuctionList, getTinygrailCharacterData, auctionCharacter,
} from '@/api/user';
import { getCharacterDetail, getCharacterLevels } from '@/api/character';
import { createRateLimiter } from './rate-limit';

export interface CostRow {
  key: string;
  characterId: number;
  auctionId: number;
  quantity?: number;
  level?: number;
  characterName: string;
  price: number;
  valhalla: number;
  cost: number;
}

export async function measureAuctionCost(signal?: AbortSignal) {
  // 翻页取回全部拍卖记录
  const items: AuctionItem[] = [];
  let page = 1;
  let totalPages = 1;
  let expectedItems = 0;
  do {
    const response = await getUserAuctions(page, 50, signal);
    if (signal?.aborted) return null;
    if (response.State !== 0) {
      throw new Error(
        response.Message ?? '获取拍卖记录失败',
      );
    }
    const { TotalPages, Items, TotalItems } = response.Value;
    if (page === 1) expectedItems = TotalItems;
    if (!Number.isInteger(TotalPages) || TotalPages < 0 ||
        !Number.isSafeInteger(expectedItems) || TotalPages > expectedItems + 1 ||
        TotalItems !== expectedItems ||
        (page > 1 && (TotalPages !== totalPages || !Items.length))) {
      throw new Error('竞拍分页数据不完整，请重新测算');
    }
    items.push(...Items);
    if (items.length > expectedItems) throw new Error('竞拍记录数量异常，请重新测算');
    totalPages = Math.max(1, response.Value.TotalPages);
    page++;
  } while (page <= totalPages);

  if (signal?.aborted) return null;

  if (items.length !== expectedItems) {
    throw new Error('竞拍记录不完整，已保留上次结果');
  }

  // 只保留竞拍中且英灵殿还有股数的记录，同角色取最新一条
  const activeMap = new Map<number, AuctionItem>();
  items.forEach((item) => {
    if (item.State !== 0 || item.Type <= 0) return;
    if (!Number.isSafeInteger(item.CharacterId) || item.CharacterId <= 0 ||
        !Number.isSafeInteger(item.Type) || !Number.isFinite(item.Price) || item.Price <= 0) {
      throw new Error('竞拍价格或数量异常，已保留上次结果');
    }
    const existing = activeMap.get(item.CharacterId);
    if (!existing || item.Id > existing.Id) {
      activeMap.set(item.CharacterId, item);
    }
  });

  const costRows: CostRow[] = Array.from(
    activeMap.values(),
  ).map((item) => ({
    key: `${item.CharacterId}-${item.Id}`,
    characterId: item.CharacterId,
    auctionId: item.Id,
    quantity: Number.isSafeInteger(item.Amount) && item.Amount > 0 ? item.Amount : undefined,
    level: validLevel(item.Level) ? item.Level : undefined,
    characterName: item.Name || `#${item.CharacterId}`,
    price: item.Price,
    valhalla: item.Type,
    cost: item.Price * item.Type,
  }));

  const rows = await batchAuctionLevels(costRows, signal);
  return signal?.aborted ? null : { rows, summary: auctionSummary(rows) };
}

export function bidSpend(row: CostRow) {
  return row.quantity === undefined ? undefined : Math.round(row.price * 100) * row.quantity / 100;
}

export function auctionSummary(rows: CostRow[]) {
  // 缺失个人股数时不能用英灵殿余量替代，也不能把部分金额当作总额。
  let cents = 0;
  for (const row of rows) {
    const spend = bidSpend(row);
    if (spend === undefined) { cents = NaN; break; }
    cents += Math.round(spend * 100);
  }
  return {
    spend: Number.isFinite(cents) ? cents / 100 : undefined,
    cost: rows.reduce((sum, row) => sum + row.cost, 0),
    characters: rows.length,
    shares: rows.reduce((sum, row) => sum + row.valhalla, 0),
  };
}

export interface AuctionHistory {
  id: string;
  time: string;
  cost: number;
  characters: number;
  shares: number;
  spend?: number;
  levels?: { level: number; count: number }[];
}

const validLevel = (level?: number): level is number =>
  level !== undefined && Number.isSafeInteger(level) && level >= 0;

export function weeklyHistory(entries: AuctionHistory[]) {
  const valid = entries.filter((item) => item &&
    [item.cost, item.shares, item.characters].every(Number.isFinite));
  return latestPerWeek(valid).map(({ levels, ...summary }): AuctionHistory => {
    const counts = Array.isArray(levels) ? levels.filter((entry) =>
      entry && validLevel(entry.level) && Number.isSafeInteger(entry.count) && entry.count > 0) : [];
    if (!Number.isFinite(summary.spend)) delete summary.spend;
    return counts.length ? { ...summary, levels: counts } : summary;
  });
}

export function auctionLevels(rows: CostRow[]) {
  const counts = new Map<number, number>();
  for (const row of rows) {
    if (!validLevel(row.level)) continue;
    counts.set(row.level, (counts.get(row.level) ?? 0) + 1);
  }
  return Array.from(counts, ([level, count]) => ({ level, count })).sort((a, b) => b.level - a.level);
}

// 首次测算只批量查询缺失等级，失败不阻断金额统计，也不自动逐个重试。
async function batchAuctionLevels(rows: CostRow[], signal?: AbortSignal) {
  const missing = rows.filter((row) => !validLevel(row.level)).map((row) => row.characterId);
  const levels = new Map<number, number>();
  const limit = createRateLimiter(4);
  for (let offset = 0; offset < missing.length && !signal?.aborted; offset += 50) {
    await limit();
    if (signal?.aborted) break;
    const ids = missing.slice(offset, offset + 50);
    try {
      const response = await getCharacterLevels(ids, signal);
      if (response.State !== 0 || !Array.isArray(response.Value)) break;
      for (const item of response.Value) {
        const id = item.CharacterId || item.Id;
        if (ids.includes(id) && validLevel(item.Level)) levels.set(id, item.Level);
      }
    } catch { break; }
  }
  return rows.map((row) => levels.has(row.characterId)
    ? { ...row, level: levels.get(row.characterId) } : row);
}

// 部分角色等级仍缺失时，允许手动补查。读取失败不能视为 ST3。
export async function loadAuctionLevels(rows: CostRow[], signal?: AbortSignal) {
  const next = rows.slice();
  const limit = createRateLimiter(8);
  let cursor = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (cursor < rows.length && !signal?.aborted) {
      const i = cursor++;
      const row = rows[i];
      if (validLevel(row.level)) continue;
      await limit();
      if (signal?.aborted) return;
      try {
        const res = await getCharacterDetail(row.characterId, signal);
        if (res.State === 0 && res.Value && 'Level' in res.Value &&
            validLevel(res.Value.Level)) {
          next[i] = { ...row, level: res.Value.Level };
        }
      } catch { /* 保留缺失状态，允许只重试缺失项。 */ }
    }
  }));
  return next;
}

export async function readAuction(row: CostRow) {
  if (!Number.isSafeInteger(row.auctionId) || row.auctionId <= 0 ||
      !Number.isSafeInteger(row.characterId) || row.characterId <= 0) {
    throw new Error('缺少有效的竞拍编号，请重新测算');
  }
  const info = await readAuctionOffer(row.characterId);
  if (info.auctionId !== row.auctionId) throw new Error('未找到对应的进行中竞拍，请重新测算');
  return info;
}

// 角色页和建塔可以首次参拍，竞拍修改必须另外校验原单编号。
export async function readAuctionOffer(characterId: number) {
  if (!Number.isSafeInteger(characterId) || characterId <= 0) throw new Error('无效角色编号');
  const period = auctionPeriod(new Date().toISOString());
  const [list, pool] = await Promise.all([
    getAuctionList([characterId]), getTinygrailCharacterData(characterId),
  ]);
  if (list.State !== 0 || !Array.isArray(list.Value)) throw new Error(list.Message || '无法读取现有竞拍');
  const entry = list.Value[0];
  if (list.Value.length > 1 || (list.Value.length && entry?.CharacterId !== characterId)) {
    throw new Error('竞拍角色不匹配，请刷新');
  }
  const bid = entry && !(entry.Amount === 0 && entry.Price === 0) ? entry : null;
  if (bid && (!Number.isSafeInteger(bid.Id) || bid.Id <= 0 || !Number.isSafeInteger(bid.Amount) ||
      bid.Amount <= 0 || !Number.isFinite(bid.Price) || bid.Price <= 0)) {
    throw new Error('无法确认原竞拍，请刷新');
  }
  if (pool.State !== 0 || !pool.Value ||
      (pool.Value.CharacterId != null && pool.Value.CharacterId !== characterId)) {
    throw new Error(pool.Message || '无法确认英灵殿余量，请重新测算');
  }
  const data = pool.Value;
  if (data.Total === 0) throw new Error('英灵殿暂无可拍股数');
  const users = data.AuctionUsers ?? entry?.State;
  const demand = data.AuctionTotal ?? entry?.Type;
  if (![users, demand, data.Total].every((n) => Number.isSafeInteger(n) && n >= 0)) {
    throw new Error('竞拍信息不完整');
  }
  if (period !== auctionPeriod(new Date().toISOString())) throw new Error('拍卖已跨期，请重新测算');
  return {
    auctionId: bid?.Id ?? null, characterId, price: bid?.Price ?? 0, quantity: bid?.Amount ?? 0,
    users, demand, valhalla: data.Total,
    floor: Number.isFinite(data.Price) ? Math.ceil(data.Price * 100 - 1e-8) / 100 : 0,
    period,
  };
}

export type AuctionInfo = Awaited<ReturnType<typeof readAuction>>;

export function auctionValidation(info: AuctionInfo, price: number, amount: number) {
  if (!Number.isFinite(price) || price <= 0 || Number(price.toFixed(2)) !== price) {
    return '请输入大于零且最多两位小数的价格';
  }
  if (!Number.isSafeInteger(amount) || amount <= 0 || !Number.isFinite(price * amount)) {
    return '请输入有效的正整数股数';
  }
  if (price < info.floor) return `出价不能低于底价 ₵${info.floor}`;
  if (price === info.price && amount === info.quantity) return '请修改价格或数量';
  return '';
}

export async function reviseAuction(row: CostRow, original: AuctionInfo, price: number, amount: number) {
  const invalid = auctionValidation(original, price, amount);
  if (invalid) throw new Error(invalid);
  // 提交前复核我的原竞拍，避免跨期、撤拍或其他标签页改价后误开新拍。
  const latest = await readAuction(row);
  if (latest.period !== original.period || latest.price !== original.price ||
      latest.quantity !== original.quantity || latest.valhalla !== original.valhalla ||
      auctionValidation(latest, price, amount)) {
    throw new Error('竞拍数据已变化，请重新测算后再修改');
  }
  const result = await auctionCharacter(row.characterId, amount, price);
  if (result.State !== 0) throw new Error(result.Message || '修改竞拍失败');
  return { ...row, price, quantity: amount, valhalla: latest.valhalla, cost: price * latest.valhalla };
}
