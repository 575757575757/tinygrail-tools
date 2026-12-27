import { bidCharacter, cancelBidOrder } from '@/api/user';
import type { OrderSnapshotItem } from './order-snapshot';

const LOCK_PREFIX = 'tinygrail-magic:auto-replenish-lock:v1:';
const journalKey = (userId: number) => `tinygrail-tools:order-actions:${userId}`;
export type ActionStatus = '改单中' | '已改单' | '待核对' | '已处理';
type Journal = Record<string, { status: ActionStatus; at: number }>;

export const actionKey = (item: Pick<OrderSnapshotItem, 'characterId' | 'orderId'>) =>
  `${item.characterId}-${item.orderId}`;

// 在订单写请求之前记录原单号，刷新、超时或切换标签页都不能再次提交同一笔。
export function readActions(userId: number): Journal {
  const journal = JSON.parse(localStorage.getItem(journalKey(userId)) || '{}');
  if (!journal || typeof journal !== 'object' || Array.isArray(journal)) {
    throw new Error('无法读取改单记录，请核对委托');
  }
  return journal;
}

export function recordAction(userId: number, key: string, status: ActionStatus) {
  const actions = readActions(userId);
  actions[key] = { status, at: Date.now() };
  localStorage.setItem(journalKey(userId), JSON.stringify(actions));
}

// 仅在新基准成功落盘后释放旧标记，旧扫描仍由 scanTime 拦截。
export function clearActions(userId: number) {
  localStorage.removeItem(journalKey(userId));
}

export const withCheckLock = async (
  userId: number,
  task: () => Promise<void>,
): Promise<boolean> => {
  const lockName = `${LOCK_PREFIX}${userId}`;

  if (navigator.locks) {
    return navigator.locks.request(
      lockName,
      { ifAvailable: true },
      async (lock) => {
        if (!lock) return false;
        await task();
        return true;
      },
    );
  }

  const owner = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
  const key = `${lockName}:lease`;
  const now = Date.now();
  let renewTimer: number;

  try {
    const current = JSON.parse(
      localStorage.getItem(key) || 'null',
    ) as {
      owner?: string;
      expiresAt?: number;
    } | null;
    if (current?.expiresAt && current.expiresAt > now)
      return false;

    localStorage.setItem(
      key,
      JSON.stringify({ owner, expiresAt: now + 30000 }),
    );
    renewTimer = window.setInterval(() => {
      localStorage.setItem(
        key,
        JSON.stringify({
          owner,
          expiresAt: Date.now() + 30000,
        }),
      );
    }, 10000);
  } catch (error) {
    console.error('获取自动补单执行锁失败:', error);
    return false;
  }

  try {
    await task();
    return true;
  } finally {
    window.clearInterval(renewTimer);
    const latest = JSON.parse(
      localStorage.getItem(key) || 'null',
    ) as {
      owner?: string;
    } | null;
    if (latest?.owner === owner) localStorage.removeItem(key);
  }
};

export async function editBuyOrder(
  userId: number,
  row: OrderSnapshotItem,
  price: number,
  amount: number,
  scanTime: string,
) {
  const key = actionKey(row);
  const acquired = await withCheckLock(userId, async () => {
    if (readActions(userId)[key]?.at >= Date.parse(scanTime)) throw new Error('该委托已处理，请重新统计');
    recordAction(userId, key, '改单中');
    let cancelled = false;
    try {
      const cancel = await cancelBidOrder(row.orderId);
      if (cancel.State !== 0) throw new Error(cancel.Message || '撤销原挂单失败');
      cancelled = true;
      const bid = await bidCharacter(row.characterId, price, amount, row.type === 1);
      if (bid.State !== 0) throw new Error(bid.Message || '重新挂单失败');
      recordAction(userId, key, '已改单');
    } catch (error) {
      recordAction(userId, key, '待核对');
      const reason = error instanceof Error ? error.message : '请求失败';
      throw new Error(cancelled
        ? `原单已撤销，重挂未确认，请核对委托。${reason}`
        : `原单未确认撤销，未重挂。${reason}`);
    }
  });
  if (!acquired) throw new Error('另一页面正在处理委托，请稍后重试');
}
