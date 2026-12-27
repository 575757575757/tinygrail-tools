/**
 * 挂单明细快照。
 *
 * 「自动补单」改为只依据上一次明细：对比两次统计的明细，
 * 找出完全成交（上次有、这次没了）与部分成交（股数减少）的挂单，
 * 不再扫描全部角色和资金日志。
 *
 * 快照写入 localStorage，跨脚本版本保留——更新脚本不会清掉上一次明细。
 */

/** 快照里的单张挂单 */
export interface OrderSnapshotItem {
  characterId: number;
  characterName: string;
  level: number;
  orderId: number;
  price: number;
  amount: number;
  type: number;
}

export interface OrderSnapshot {
  userId?: number;
  scanTime?: string;
  /** 快照生成时间（ISO） */
  time: string;
  /** 统计时的挂单总数 */
  orders: number;
  items: OrderSnapshotItem[];
}

/**
 * 存储键不带版本号后缀，保证升级脚本后仍能读到旧快照。
 */
const STORAGE_KEY = 'tinygrail-tools:order-snapshot';

/** 读取上一次明细快照；没有或损坏时返回 null */
export function loadOrderSnapshot(userId?: number | null): OrderSnapshot | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OrderSnapshot;
    if (!parsed || !Array.isArray(parsed.items)) return null;
    if (userId && parsed.userId && parsed.userId !== userId) return null;
    if (parsed.orders !== parsed.items.length || !Number.isFinite(Date.parse(parsed.time))) return null;
    if (parsed.items.some((item) => !item || !Number.isSafeInteger(item.orderId) ||
        !Number.isSafeInteger(item.characterId) || typeof item.characterName !== 'string' ||
        !Number.isSafeInteger(item.amount) || item.amount <= 0 ||
        !Number.isFinite(item.price) || item.price <= 0)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** 写入明细快照（只保留最近一次） */
export function saveOrderSnapshot(
  items: OrderSnapshotItem[],
  userId?: number,
  scanTime?: string,
): void {
  try {
    const snapshot: OrderSnapshot = {
      userId,
      scanTime,
      time: new Date().toISOString(),
      orders: items.length,
      items,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    throw new Error('无法保存补单基准，请检查浏览器存储并核对委托，勿重复补单');
  }
}

/** 清空快照（用户主动重置时使用） */
export function clearOrderSnapshot(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 忽略
  }
}

/** 成交明细：上一张挂单现在成交了多少 */
export interface FilledOrder {
  characterId: number;
  characterName: string;
  level: number;
  orderId: number;
  price: number;
  /** 上次的股数 */
  previousAmount: number;
  /** 这次的股数（完全成交为 0） */
  currentAmount: number;
  /** 成交股数 */
  filledAmount: number;
  type: number;
  /** 完全成交（这次已不存在）还是部分成交 */
  kind: 'full' | 'partial';
}

/**
 * 对比两次明细，得出需要补单的挂单。
 *
 * 匹配键：characterId + orderId。
 * - 上次有、这次没有 → 完全成交
 * - 两次都有但股数变少 → 部分成交
 *
 * 新增的挂单（上次没有）不算成交。
 */
export function diffSnapshots(
  previous: OrderSnapshot,
  current: OrderSnapshotItem[],
): FilledOrder[] {
  const currentMap = new Map<string, OrderSnapshotItem>();
  current.forEach((item) => {
    currentMap.set(`${item.characterId}-${item.orderId}`, item);
  });

  const filled: FilledOrder[] = [];
  previous.items.forEach((prev) => {
    const key = `${prev.characterId}-${prev.orderId}`;
    const now = currentMap.get(key);

    if (!now) {
      // 挂单消失 = 完全成交
      filled.push({
        characterId: prev.characterId,
        characterName: prev.characterName,
        level: prev.level,
        orderId: prev.orderId,
        price: prev.price,
        previousAmount: prev.amount,
        currentAmount: 0,
        filledAmount: prev.amount,
        type: prev.type,
        kind: 'full',
      });
      return;
    }

    if (now.amount < prev.amount) {
      // 股数减少 = 部分成交
      filled.push({
        characterId: prev.characterId,
        characterName: prev.characterName,
        level: prev.level,
        orderId: prev.orderId,
        price: prev.price,
        previousAmount: prev.amount,
        currentAmount: now.amount,
        filledAmount: prev.amount - now.amount,
        type: prev.type,
        kind: 'partial',
      });
    }
  });

  return filled;
}
