import { getCharacterDepth, type AskDepthItem } from '@/api/character';
import { getUserCharacterData } from '@/api/user';
import { readMyTemples } from './my-temples';
import { hasQuote } from './order-book';
import { scanMarketItems } from './rate-limit';

export interface TempleRow {
  characterId: number;
  name: string;
  level: number;
  assets: number;
  capacity: number;
  held: number | null;
  available: number | null;
  valhalla: number | null;
  gensokyo: number | null;
  lowest: number | null;
  shares: number | null;
  unpriced: number;
}

export type TempleProgress = (stage: 'temples' | 'market', done: number, total: number) => void;

const validCount = (n: number) => Number.isSafeInteger(n) && n >= 0;

export const templeGoals = [500, 2500, 12500] as const;

// 先按 1 股补 2 点恢复到上限，再按 1 股 1 点提高上限。已达到上限门槛的塔不再列入。
export function templeNeeds(assets: number, capacity: number, goal: number, available: number | null = 0) {
  if (capacity <= 0 || capacity >= goal) return null;
  const restore = Math.ceil(Math.max(0, capacity - assets) / 2);
  const upgrade = goal - capacity;
  return { goal, restore, upgrade, missing: available === null ? null : Math.max(0, restore + upgrade - available) };
}

export function forTempleGoal(rows: TempleRow[], goal: number) {
  return rows.flatMap(row => {
    const needs = templeNeeds(row.assets, row.capacity, goal, row.available);
    return needs ? [{ ...row, ...needs }] : [];
  });
}

export type TemplePlan = ReturnType<typeof forTempleGoal>[number];

export function summarizeAsks(asks: AskDepthItem[]) {
  let lowest: number | null = null;
  let shares = 0, unpriced = 0;
  for (const ask of asks) {
    if (!validCount(ask.Amount) || !Number.isFinite(ask.Price) || ask.Price < 0) {
      throw new Error('卖单数据异常');
    }
    if (!ask.Amount) continue;
    // 盘口有时会返回价格为零的冰山汇总，不能算成可按零价买入。
    if (!hasQuote(ask.Price)) {
      unpriced += ask.Amount;
      continue;
    }
    shares += ask.Amount;
    lowest = lowest === null ? ask.Price : Math.min(lowest, ask.Price);
  }
  return { lowest, shares, unpriced };
}

const sources = ['mine', 'valhalla', 'gensokyo', 'asks'] as const;

async function readSupply(row: TempleRow, kind: typeof sources[number], owner: number, userName: string, signal?: AbortSignal) {
  if (kind === 'asks') {
    const depth = await getCharacterDepth(row.characterId, signal);
    if (depth.State !== 0 || !Array.isArray(depth.Value?.Asks)) throw new Error('卖单读取失败');
    Object.assign(row, summarizeAsks(depth.Value.Asks));
    return;
  }
  // 与官网角色页一致，分别读取英灵殿和幻想乡的可用股数。
  const account = kind === 'mine' ? encodeURIComponent(userName) : kind === 'valhalla' ? 'tinygrail' : 'blueleaf';
  const result = await getUserCharacterData(row.characterId, account, signal);
  const data = result.Value;
  if (result.State !== 0 || data?.CharacterId !== row.characterId || !validCount(data.Amount)) {
    throw new Error('持股读取失败');
  }
  if (kind === 'mine') {
    if (data.UserId !== owner || !validCount(data.Total) || data.Total < data.Amount) {
      throw new Error('无法确认我的持股');
    }
    row.held = data.Total;
    row.available = data.Amount;
  } else row[kind] = data.Amount;
}

const ignoredKey = (owner: number) => `tinygrail-magic:temple-ignored:${owner}`;

function ignoredIds(owner: number) {
  const ids: unknown = JSON.parse(localStorage.getItem(ignoredKey(owner)) ?? '[]');
  if (!Array.isArray(ids) || !ids.every(id => Number.isSafeInteger(id) && id > 0)) {
    throw new Error('忽略名单格式异常');
  }
  return new Set<number>(ids);
}

function saveIgnored(owner: number, id: number, ignored: boolean) {
  try {
    const ids = ignoredIds(owner);
    if (ignored) ids.add(id);
    else ids.delete(id);
    localStorage.setItem(ignoredKey(owner), JSON.stringify([...ids]));
  } catch {
    throw new Error('无法保存忽略名单，请检查浏览器本地存储');
  }
}

async function readSupplies(rows: TempleRow[], owner: number, userName: string, signal: AbortSignal,
  progress?: TempleProgress) {
  // 请求可以乱序完成。每个角色的四个来源都已返回（含读取失败）才计一次进度。
  const remaining = rows.map(() => sources.length);
  let done = 0;
  progress?.('market', 0, rows.length);
  return scanMarketItems(rows.length * sources.length, signal, index => {
    const row = rows[Math.floor(index / sources.length)];
    return readSupply(row, sources[index % sources.length], owner, userName, signal);
  }, index => {
    if (--remaining[Math.floor(index / sources.length)] === 0) progress?.('market', ++done, rows.length);
  });
}

export async function scanTemples(signal: AbortSignal, progress: TempleProgress) {
  const { owner, userName, temples } = await readMyTemples(signal, (page, pages) => progress('temples', page, pages));
  let ids = new Set<number>(), ignoreUnavailable = false;
  try { ids = ignoredIds(owner); }
  catch { ignoreUnavailable = true; }
  const rows: TempleRow[] = [], ignored: TempleRow[] = [];
  for (const { temple: t } of temples.values()) {
    if (!validCount(t.Assets) || !validCount(t.Sacrifices) || !validCount(t.CharacterLevel)) {
      throw new Error('圣殿资产或角色等级异常，请重新查询');
    }
    if (!templeNeeds(t.Assets, t.Sacrifices, templeGoals[2])) continue;
    const list = ids.has(t.CharacterId) ? ignored : rows;
    list.push({
      characterId: t.CharacterId, name: t.CharacterName || t.Name || '#' + t.CharacterId,
      level: t.CharacterLevel, assets: t.Assets, capacity: t.Sacrifices,
      held: null, available: null, valhalla: null, gensokyo: null,
      lowest: null, shares: null, unpriced: 0,
    });
  }

  const limited = await readSupplies(rows, owner, userName, signal, progress);
  return { owner, userName, rows, ignored, ignoreUnavailable, partial: incompleteRows(rows), limited, at: Date.now(), checked: temples.size };
}

function incompleteRows(rows: TempleRow[]) {
  return rows.filter(r => r.held === null || r.valhalla === null || r.gensokyo === null || r.shares === null).length;
}

export type TempleScan = Awaited<ReturnType<typeof scanTemples>>;

export function ignoreTemple(scan: TempleScan, id: number): TempleScan {
  const row = scan.rows.find(item => item.characterId === id);
  if (!row) return scan;
  saveIgnored(scan.owner, id, true);
  const rows = scan.rows.filter(item => item !== row);
  return { ...scan, rows, ignored: [row, ...scan.ignored], partial: incompleteRows(rows) };
}

// 恢复时只补查这个角色。中断或限流时不改忽略名单，也不回填旧报价。
export async function restoreTemple(scan: TempleScan, id: number, signal: AbortSignal): Promise<TempleScan> {
  const row = scan.ignored.find(item => item.characterId === id);
  if (!row) return scan;
  const fresh: TempleRow = { ...row, held: null, available: null, valhalla: null, gensokyo: null,
    lowest: null, shares: null, unpriced: 0 };
  const limited = await readSupplies([fresh], scan.owner, scan.userName, signal);
  signal.throwIfAborted();
  if (limited) throw new Error('小圣杯已限流，请稍后再恢复');
  saveIgnored(scan.owner, id, false);
  const rows = [...scan.rows, fresh];
  return { ...scan, rows, ignored: scan.ignored.filter(item => item !== row), partial: incompleteRows(rows) };
}

// 委托可能只成交一部分，不能直接把提交的股数加到持股上。
export async function refreshTempleHolding(scan: TempleScan, characterId: number) {
  const prior = scan.rows.find(row => row.characterId === characterId);
  if (!prior) return scan;
  const next: TempleRow = { ...prior, held: null, available: null };
  try {
    await readSupply(next, 'mine', scan.owner, scan.userName);
  } catch { /* 保留未读取状态，避免继续使用交易前的持股 */ }
  const rows = scan.rows.map(row => row === prior ? next : row);
  return { ...scan, rows, partial: incompleteRows(rows) };
}

export type TempleSort = 'name' | 'capacity' | 'held' | 'missing' | 'valhalla' | 'gensokyo' | 'lowest' | 'shares';

export function visibleTemples(rows: TemplePlan[], query: string, sort: TempleSort, desc: boolean) {
  const keyword = query.trim().toLowerCase();
  return rows.filter(row => row.name.toLowerCase().includes(keyword) || String(row.characterId).includes(keyword))
    .sort((a, b) => {
      const left = a[sort], right = b[sort];
      if (left === null || right === null) return Number(left === null) - Number(right === null);
      const difference = typeof left === 'string' ? left.localeCompare(String(right), 'zh-CN') :
        left - Number(right);
      return (desc ? -difference : difference) || a.characterId - b.characterId;
    });
}
