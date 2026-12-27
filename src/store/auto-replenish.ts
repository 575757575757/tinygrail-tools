import {
  BalanceLogItem,
  bidCharacter,
  cancelBidOrder,
  getBalanceLog,
  getUserTrading,
  TradeOrderItem,
} from '@/api/user';
import { decodeHTMLEntities } from '@/lib/utils';
import {
  actionKey, clearActions, readActions, recordAction, withCheckLock,
} from '@/lib/order-actions';
import {
  diffSnapshots,
  loadOrderSnapshot,
  saveOrderSnapshot,
  type OrderSnapshotItem,
} from '@/lib/order-snapshot';
import { create } from '@/lib/store';

const STORAGE_PREFIX = 'tinygrail-magic:auto-replenish:v1:';
const EVENT_TTL = 24 * 60 * 60 * 1000;
const MAX_EVENTS = 500;
export type AutoReplenishPhase =
  | 'uninitialized'
  | 'paused'
  | 'checking';

export type AutoReplenishEventKind =
  | 'baseline'
  | 'fill'
  | 'replace'
  | 'skip'
  | 'error'
  | 'placement';

export type AutoReplenishEventStatus =
  | 'info'
  | 'success'
  | 'skipped'
  | 'failed';

export interface AutoReplenishEvent {
  id: string;
  time: string;
  kind: AutoReplenishEventKind;
  status: AutoReplenishEventStatus;
  characterId: number;
  characterName: string;
  orderId: number | null;
  price: number;
  filledAmount: number;
  originalAmount: number;
  type: number;
  message: string;
}

export interface AutoReplenishCharacterOverride {
  skip: boolean;
  maxPrice: number | null;
  /** 重挂时使用的单价；null 表示沿用全局配置，0 表示沿用原挂单单价。 */
  replacePrice: number | null;
  replaceShares: number | null;
}

export interface AutoReplenishProgress {
  current: number;
  total: number;
  label: string;
}

interface PersistedState {
  initialized: boolean;
  baselineComplete: boolean;
  globalMaxPrice: number;
  /** 全局重挂单价；0 表示沿用原挂单单价。 */
  replacePrice: number;
  replaceShares: number;
  characterOverrides: Record<
    string,
    AutoReplenishCharacterOverride
  >;
  trackedOrders: OrderSnapshotItem[];
  events: AutoReplenishEvent[];
  lastCheckAt: string | null;
  lastCheckMessage: string;
  pausedCharacters: Record<
    string,
    { reason: string; time: string }
  >;
}

export interface AutoReplenishState extends PersistedState {
  userId: number | null;
  phase: AutoReplenishPhase;
  progress: AutoReplenishProgress | null;
  hydrateForUser: (userId: number | null) => void;
  initializeAndCheck: (
    maxPrice: number,
    replacePrice: number,
    replaceShares: number,
    items: OrderSnapshotItem[],
    scanTime: string | null,
  ) => Promise<void>;
  updateGlobalLimits: (
    maxPrice: number,
    replacePrice: number,
    replaceShares: number,
  ) => void;
  setCharacterOverride: (
    characterId: number,
    override: AutoReplenishCharacterOverride,
  ) => void;
  clearCharacterOverride: (characterId: number) => void;
  resumeCharacter: (characterId: number) => void;
  replenishFromSnapshot: (
    current: OrderSnapshotItem[],
    scanTime: string,
  ) => Promise<{ filled: number; placed: number }>;
}

type StoreGet = () => AutoReplenishState;
type StoreSet = (
  partial:
    | Partial<AutoReplenishState>
    | ((
        state: AutoReplenishState,
      ) => Partial<AutoReplenishState>),
) => void;

const emptyPersistedState = (): PersistedState => ({
  initialized: false,
  baselineComplete: false,
  globalMaxPrice: 0,
  replacePrice: 0,
  replaceShares: 0,
  characterOverrides: {},
  trackedOrders: [],
  events: [],
  lastCheckAt: null,
  lastCheckMessage: '',
  pausedCharacters: {},
});

const initialStoreState: PersistedState & Pick<
  AutoReplenishState, 'userId' | 'phase' | 'progress'
> = {
  ...emptyPersistedState(),
  userId: null,
  phase: 'uninitialized',
  progress: null,
};

const storageKey = (userId: number) =>
  `${STORAGE_PREFIX}${userId}`;

/** 重挂单价：0（或未填写）表示沿用原挂单价格，其余保留两位小数。 */
const normalizeReplacePrice = (value: number): number => {
  const price = Number(value) || 0;
  if (price <= 0) return 0;
  return Math.round(price * 100) / 100;
};

const createId = (prefix: string) => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

const pruneEvents = (events: AutoReplenishEvent[]) => {
  const cutoff = Date.now() - EVENT_TTL;
  // 保留最近的处理记录，同时避免大量跳过事件挤掉原本单独保留的成功记录。
  let successes = 0;
  return events
    .filter((event) => new Date(event.time).getTime() >= cutoff)
    .sort(
      (a, b) =>
        new Date(b.time).getTime() - new Date(a.time).getTime(),
    )
    .filter((event, index) => {
      if (event.status === 'success') successes++;
      return index < MAX_EVENTS || (event.status === 'success' && successes <= MAX_EVENTS);
    });
};

const appendEvents = (
  current: AutoReplenishEvent[],
  next: AutoReplenishEvent[],
) => pruneEvents([...next, ...current]);

const createEvent = (
  event: Omit<AutoReplenishEvent, 'id' | 'time'> & {
    id?: string;
    time?: string;
  },
): AutoReplenishEvent => ({
  ...event,
  id: event.id ?? createId('event'),
  time: event.time ?? new Date().toISOString(),
});

const loadPersistedState = (userId: number): PersistedState => {
  const fallback = emptyPersistedState();
  try {
    const raw = localStorage.getItem(storageKey(userId));
    if (!raw) return fallback;

    // 旧版成功记录曾在两个列表保存。按事件编号合并，避免误合并同一角色的不同订单。
    const { replenishHistory, ...parsed } = JSON.parse(raw) as Partial<PersistedState> & {
      replenishHistory?: AutoReplenishEvent[];
    };
    const combined = [...(parsed.events ?? []), ...(replenishHistory ?? [])];
    const unique = new Map(combined.map((event) => [event.id, event]));
    return {
      ...fallback,
      ...parsed,
      characterOverrides: Object.fromEntries(
        Object.entries(parsed.characterOverrides ?? {}).map(
          ([key, value]) => [
            key,
            {
              skip: value?.skip ?? false,
              maxPrice: value?.maxPrice ?? null,
              replacePrice: value?.replacePrice ?? null,
              replaceShares: value?.replaceShares ?? null,
            },
          ],
        ),
      ),
      trackedOrders: loadOrderSnapshot(userId)?.items ?? [],
      events: pruneEvents([...unique.values()]),
      pausedCharacters: parsed.pausedCharacters ?? {},
    };
  } catch (error) {
    console.error('读取自动补单数据失败:', error);
    return fallback;
  }
};

export const useAutoReplenishStore =
  create<AutoReplenishState>()((set, get) => ({
    ...initialStoreState,
    hydrateForUser: (userId) => {
      if (userId === get().userId) return;

      if (userId === null) {
        set({
          ...emptyPersistedState(),
          userId: null,
          phase: 'uninitialized',
          progress: null,
        });
        return;
      }

      const persisted = loadPersistedState(userId);
      set({
        ...persisted,
        userId,
        phase: persisted.initialized
          ? 'paused'
          : 'uninitialized',
        progress: null,
      });
    },
    initializeAndCheck: async (maxPrice, replacePrice, replaceShares, items, scanTime) => {
      const { userId } = get();
      if (!userId || !scanTime) throw new Error('请先重新统计买单，再建立基线');
      const acquired = await withCheckLock(userId, async () => {
        // 初始化只引用上次完整明细，不启动第二套扫描或补单流程。
        const previous = loadOrderSnapshot(userId);
        if (!previous) {
          const actions = readActions(userId);
          if (items.some((item) => actions[actionKey(item)]?.at >= Date.parse(scanTime))) {
            throw new Error('挂单已手动修改，请先重新统计');
          }
          commitBaseline(userId, items, scanTime, set);
        }
        set({
          initialized: true,
          baselineComplete: true,
          trackedOrders: previous?.items ?? items,
          globalMaxPrice: maxPrice,
          replacePrice: normalizeReplacePrice(replacePrice),
          replaceShares: Math.floor(replaceShares),
          lastCheckAt: new Date().toISOString(),
          lastCheckMessage: '配置已保存，已建立基线，本次未下单。',
        });
      });
      if (!acquired) throw new Error('其他页面正在处理委托，请稍后重试');
    },
    updateGlobalLimits: (
      maxPrice,
      replacePrice,
      replaceShares,
    ) => {
      if (maxPrice <= 0) return;
      set({
        globalMaxPrice: maxPrice,
        replacePrice: normalizeReplacePrice(replacePrice),
        replaceShares: Math.max(
          0,
          Math.floor(replaceShares) || 0,
        ),
        lastCheckMessage: '全局配置已更新。',
      });
    },
    setCharacterOverride: (characterId, override) => {
      set((state) => ({
        characterOverrides: {
          ...state.characterOverrides,
          [characterId]: override,
        },
        lastCheckMessage: `已更新角色 #${characterId} 的补单配置。`,
      }));
    },
    clearCharacterOverride: (characterId) => {
      set((state) => {
        const characterOverrides = {
          ...state.characterOverrides,
        };
        delete characterOverrides[characterId];
        return {
          characterOverrides,
          lastCheckMessage: `角色 #${characterId} 已恢复使用全局配置。`,
        };
      });
    },
    resumeCharacter: (characterId) => {
      set((state) => {
        const pausedCharacters = { ...state.pausedCharacters };
        delete pausedCharacters[characterId];
        return {
          pausedCharacters,
          lastCheckMessage: `角色 #${characterId} 已恢复，下次补单时生效。`,
        };
      });
    },
    replenishFromSnapshot: async (current, scanTime) => {
      const { userId, phase } = get();
      if (!userId || phase === 'checking') throw new Error('请先登录并等待当前检查完成');
      if (!Number.isFinite(Date.parse(scanTime))) throw new Error('请先重新统计');
      let result: SnapshotResult = { filled: 0, placed: 0 };
      try {
        const acquired = await withCheckLock(userId, async () => {
          result = await replenishOrders(get, set, userId, current, scanTime);
        });
        if (!acquired) throw new Error('另一个页面正在检查或补单，请稍后重新统计');
      } finally {
        if (get().phase === 'checking') set({ phase: 'paused', progress: null });
      }
      return result;
    },
  }));

interface SnapshotResult {
  filled: number;
  placed: number;
}

async function replenishOrders(
  get: StoreGet,
  set: StoreSet,
  userId: number,
  current: OrderSnapshotItem[],
  scanTime: string,
): Promise<SnapshotResult> {
  const state = get();
  const previous = loadOrderSnapshot(userId);

  if (previous?.scanTime && Date.parse(previous.scanTime) >= Date.parse(scanTime)) {
    throw new Error('该次明细已用作补单基准，请先重新统计');
  }
  const actions = readActions(userId);
  if (current.some((item) => actions[actionKey(item)]?.at >= Date.parse(scanTime))) {
    throw new Error('当前明细含已处理的挂单，请先重新统计');
  }
  // 首次没有快照：把当前明细存为基准，本次不补单
  if (!previous) {
    commitBaseline(userId, current, scanTime, set);
    set({
      lastCheckAt: new Date().toISOString(),
      lastCheckMessage:
        '已记录当前明细作为基准，下次统计后点击补单即可自动补充成交的挂单。',
    });
    return { filled: 0, placed: 0 };
  }

  if (state.replaceShares <= 0) {
    set({
      lastCheckMessage:
        '未设置「重挂固定股数」，已暂停：本次不撤单、不补单。',
    });
    return { filled: 0, placed: 0 };
  }

  // 手动撤改、已提交和结果未知的旧单不能再作为成交补回。
  const filled = diffSnapshots(previous, current)
    .filter((item) => !actions[actionKey(item)])
    .sort((a, b) => b.currentAmount - a.currentAmount);
  if (filled.length === 0) {
    commitBaseline(userId, current, scanTime, set);
    set({
      lastCheckAt: new Date().toISOString(),
      lastCheckMessage: `与上次明细对比没有成交的挂单（共 ${current.length} 张）。`,
    });
    return { filled: 0, placed: 0 };
  }

  set({
    phase: 'checking',
    progress: {
      current: 0,
      total: filled.length,
      label: '根据上次明细补单',
    },
    lastCheckMessage: `发现 ${filled.length} 张成交挂单，正在补单…`,
  });

  /**
   * 快照差分无法区分「成交」与「用户主动撤单」——两者都是「上次有、这次没了」。
   * 这里拉最近资金日志，若该角色最后一条是「取消买入委托」，说明是用户主动撤单，不补。
   */
  const cancelledByUser = new Set<number>();
  try {
    const logs = await fetchRecentBalanceLogs(
      Math.max(Date.now() - EVENT_TTL, Date.parse(previous.scanTime || previous.time)),
    );
    const latestByCharacter = new Map<
      number,
      BalanceLogItem
    >();
    logs.forEach((log) => {
      if (log.RelatedId <= 0 || getBalanceLogKind(log) === 'other') return;
      const current = latestByCharacter.get(log.RelatedId);
      if (!current || log.Id > current.Id) {
        latestByCharacter.set(log.RelatedId, log);
      }
    });
    latestByCharacter.forEach((log, characterId) => {
      if (getBalanceLogKind(log) === 'cancelBid') {
        cancelledByUser.add(characterId);
      }
    });
  } catch {
    const message = '资金日志读取失败，无法排除主动撤单。本次未补单，请稍后重试。';
    set({ lastCheckMessage: message });
    throw new Error(message);
  }

  let placed = 0;
  const events: AutoReplenishEvent[] = [];
  // 去重使用实际重挂价。同一批多条成交或响应超时都只允许提交一次。
  const attempted = new Set<string>();
  const baseline = new Map(current.map((item) => [actionKey(item), item]));
  const activePrices = new Map<string, Set<number>>();
  for (const item of current) {
    const key = priceKey(item.characterId, item.price);
    const ids = activePrices.get(key) ?? new Set<number>();
    ids.add(item.orderId);
    activePrices.set(key, ids);
  }

  for (const [index, item] of filled.entries()) {
    const { characterId, characterName, orderId, type, price } = item;
    const event = {
      characterId, characterName, orderId, type, price,
      filledAmount: item.filledAmount, originalAmount: item.previousAmount,
    };
    const skip = (message: string) => {
      events.push(createEvent({ ...event, kind: 'skip', status: 'skipped', message }));
    };
    set({
      progress: {
        current: index + 1, total: filled.length,
        label: `核对 ${decodeHTMLEntities(characterName)}`,
      },
    });

    if (item.kind === 'full' && cancelledByUser.has(characterId)) {
      skip('检测到主动撤单，不补单。');
      continue;
    }
    const limits = getCharacterLimits(state, characterId);
    if (!limits || state.pausedCharacters[characterId]) {
      skip('该角色已剔除或暂停。');
      continue;
    }
    const amount = Math.floor(limits.replaceShares);
    const target = limits.replacePrice || price;
    if (!Number.isSafeInteger(amount) || amount <= 0 ||
        !Number.isFinite(target) || target <= 0 || !Number.isFinite(limits.maxPrice) ||
        Math.max(price, target) > limits.maxPrice || item.currentAmount >= amount) {
      skip('价格或股数不符合补单配置。');
      continue;
    }

    const key = priceKey(characterId, target);
    const ids = activePrices.get(key);
    if (attempted.has(key) || (ids && (ids.size > 1 || !ids.has(orderId)))) {
      skip('该角色同价位已有委托或本轮已处理。');
      continue;
    }
    attempted.add(key);
    const originalKey = actionKey(item);
    let cancelled = false;
    try {
      const live = await liveBids(characterId);
      const original = live.find((bid) => bid.Id === orderId);
      if (item.kind === 'full' ? !!original :
          !original || original.Amount !== item.currentAmount ||
          original.Price !== price || original.Type !== type) {
        skip('原单状态已变化，未撤单或补单。');
        continue;
      }
      const atTarget = (bid: TradeOrderItem) => priceKey(characterId, bid.Price) === key;
      if (live.some((bid) => bid.Id !== orderId && atTarget(bid))) {
        skip('实时委托中已有同价买单。');
        continue;
      }

      // 先登记，避免请求已被接受但页面刷新、超时导致下次重复下单。
      recordAction(userId, originalKey, '已处理');
      if (original) {
        const cancel = await cancelBidOrder(orderId);
        if (cancel.State !== 0) throw new Error(cancel.Message || '撤销剩余挂单失败');
        cancelled = true;
        baseline.delete(originalKey);
        const after = await liveBids(characterId);
        if (after.some((bid) => bid.Id === orderId || atTarget(bid))) {
          skip('撤单后仍发现原单或同价买单，已停止重挂，请核对。');
          continue;
        }
      }

      const response = await bidCharacter(characterId, target, amount, type === 1);
      if (response.State !== 0) throw new Error(response.Message || '补单失败');
      placed++;

      // 写请求只发一次。仅把能唯一确认的新单号带入下次基准。
      let confirmed = false;
      try {
        const matches = (await liveBids(characterId)).filter((bid) =>
          atTarget(bid) && bid.Type === type && bid.Amount <= amount &&
          !live.some((prior) => prior.Id === bid.Id),
        );
        if (matches.length === 1) {
          const bid = matches[0];
          const next = {
            characterId, characterName, level: item.level, orderId: bid.Id,
            price: bid.Price, amount: bid.Amount, type,
          };
          baseline.set(actionKey(next), next);
          confirmed = true;
        }
      } catch {
        // 可能已经成交或委托列表尚未更新，绝不重发。
      }
      events.push(createEvent({
        ...event, price: target, kind: cancelled ? 'replace' : 'fill', status: 'success',
        message: `已补挂 ${amount} 股。${confirmed ? '' : '新单号尚未确认，请核对委托。'}`,
      }));
    } catch (error) {
      const reason = error instanceof Error ? error.message : '补单失败';
      events.push(createEvent({
        ...event, kind: 'error', status: 'failed',
        message: `${cancelled ? '已撤销原单。' : ''}${reason}，请核对委托，不自动重试。`,
      }));
    }
  }

  commitBaseline(userId, Array.from(baseline.values()), scanTime, set);
  const failed = events.filter((event) => event.status === 'failed').length;
  set((currentState) => ({
    phase: 'paused',
    progress: null,
    events: appendEvents(currentState.events, events),
    lastCheckAt: new Date().toISOString(),
    lastCheckMessage: `明细变化 ${filled.length} 张，补挂 ${placed} 张，跳过 ${filled.length - placed - failed} 张，异常 ${failed} 张。`,
  }));

  return { filled: filled.length, placed };
}

const persistableKeys: (keyof PersistedState)[] = [
  'initialized',
  'baselineComplete',
  'globalMaxPrice',
  'replacePrice',
  'replaceShares',
  'characterOverrides',
  'trackedOrders',
  'events',
  'lastCheckAt',
  'lastCheckMessage',
  'pausedCharacters',
];

let persistTimer: number | null = null;
let pendingPersist: { key: string; value: string } | null =
  null;

const flushPersist = () => {
  if (persistTimer !== null) {
    window.clearTimeout(persistTimer);
    persistTimer = null;
  }
  if (pendingPersist) {
    localStorage.setItem(
      pendingPersist.key,
      pendingPersist.value,
    );
    pendingPersist = null;
  }
};

useAutoReplenishStore.subscribe((state, previous) => {
  if (!state.userId || state.userId !== previous.userId) return;
  const changed = persistableKeys.some(
    (key) => state[key] !== previous[key],
  );
  if (!changed) return;

  pendingPersist = {
    key: storageKey(state.userId),
    value: JSON.stringify(state),
  };
  if (persistTimer !== null) window.clearTimeout(persistTimer);
  persistTimer = window.setTimeout(flushPersist, 150);
});

window.addEventListener('beforeunload', flushPersist);

const fetchRecentBalanceLogs = async (cutoff: number) => {
  const pageSize = 100;
  const logs: BalanceLogItem[] = [];
  let page = 1;

  while (page <= 20) {
    const response = await getBalanceLog(page, pageSize);
    if (response.State !== 0) {
      throw new Error(
        response.Message || '获取最近资金明细失败',
      );
    }

    const items = response.Value.Items;
    if (items.length === 0) break;

    logs.push(
      ...items.filter(
        (item) => new Date(item.LogTime).getTime() >= cutoff,
      ),
    );

    const oldestTime = Math.min(
      ...items.map((item) => new Date(item.LogTime).getTime()),
    );
    if (items.length < pageSize || oldestTime < cutoff) break;
    page++;
  }

  return logs.sort((a, b) => a.Id - b.Id);
};

const getCharacterLimits = (
  state: AutoReplenishState,
  characterId: number,
) => {
  const override = state.characterOverrides[characterId];
  if (override?.skip) return null;
  return {
    maxPrice: override?.maxPrice ?? state.globalMaxPrice,
    replacePrice: normalizeReplacePrice(
      override?.replacePrice ?? state.replacePrice,
    ),
    replaceShares:
      override?.replaceShares ?? state.replaceShares,
  };
};

function priceKey(characterId: number, price: number) {
  return `${characterId}:${Math.round(price * 100)}`;
}

async function liveBids(characterId: number) {
  const response = await getUserTrading(characterId);
  if (response.State !== 0 || !Array.isArray(response.Value?.Bids)) {
    throw new Error(response.Message || '无法核对实时委托');
  }
  return response.Value.Bids.filter((bid) => bid.Amount > 0);
}

function commitBaseline(userId: number, items: OrderSnapshotItem[], scanTime: string, set: StoreSet) {
  saveOrderSnapshot(items, userId, scanTime);
  clearActions(userId);
  set({ trackedOrders: items, baselineComplete: true });
}

/**
 * 资金日志文案前缀（服务端返回，样例）：
 * - 「取消买入委托(...) #角色 解除冻结 Ncc」：用户主动撤销买单
 * - 「买入委托(...) #角色 成交 N 股」：自己的挂单被动成交，只有这一种才需要补单
 * - 「买入成交(...) #角色 买进 N 股」：用户主动买入，与挂单无关
 * 注意「取消买入委托」也包含「买入委托」，必须先判断「取消」。
 */
type BalanceLogKind =
  | 'cancelBid'
  | 'passiveFill'
  | 'activeBuy'
  | 'other';

const getBalanceLogKind = (
  item: BalanceLogItem,
): BalanceLogKind => {
  const label = decodeHTMLEntities(item.Description || '')
    .split('(')[0]
    .trim();
  if (label.includes('取消')) {
    return label.includes('买入') ? 'cancelBid' : 'other';
  }
  if (label.includes('买入成交')) return 'activeBuy';
  if (label.includes('买入委托')) return 'passiveFill';
  return 'other';
};
