import { getAllUserBids, getUserTrading } from '@/api/user';
import type { UserTradingValue } from '@/api/user';
import type { CharacterDetail } from '@/api/character';
import {
  SCAN_REQUESTS_PER_SECOND,
  SCAN_WORKERS,
  createRateLimiter,
} from '@/lib/rate-limit';

/**
 * 一次完整买单扫描的结果。
 *
 * 金额统计与自动补单基准都需要「全部买单角色 + 每个角色的委托明细」，
 * 过去两处各抓一次，打开弹窗并建立基准时会重复请求。这里把扫描结果缓存
 * 一小段时间，让两处共用同一次抓取。
 */
export interface OrderScanResult {
  at: number;
  characters: CharacterDetail[];
  tradingByCharacter: Map<number, UserTradingValue>;
  nameById: Map<number, string>;
  /** 是否完整：未被中断且所有角色委托都读取成功。 */
  complete: boolean;
  /** 读取失败的角色数。 */
  failed: number;
}

/** 缓存有效期：90 秒内建立基准可直接复用统计的扫描结果。 */
const CACHE_TTL = 90 * 1000;

let cached: OrderScanResult | null = null;

/** 读取近期扫描结果；过期或不存在时返回 null。 */
export const getCachedScan = (
  maxAge: number = CACHE_TTL,
): OrderScanResult | null => {
  if (!cached) return null;
  if (Date.now() - cached.at > maxAge) return null;
  return cached;
};

/** 写入扫描结果（同时用于金额统计与自动补单）。 */
export const setCachedScan = (
  data: Omit<OrderScanResult, 'at' | 'complete' | 'failed'> & {
    complete?: boolean;
    failed?: number;
  },
): OrderScanResult => {
  cached = {
    ...data,
    at: Date.now(),
    complete: data.complete ?? true,
    failed: data.failed ?? 0,
  };
  return cached;
};

/** 把不完整的扫描结果写为“仅角色列表、无缓存”的临时对象（不进入复用缓存）。 */
const makeResult = (
  data: Omit<OrderScanResult, 'at' | 'complete' | 'failed'>,
  complete: boolean,
  failed: number,
): OrderScanResult => ({
  ...data,
  at: Date.now(),
  complete,
  failed,
});

/** 并发上限与每秒放行速率，可在调用处覆盖。 */
const DEFAULT_WORKERS = SCAN_WORKERS;
const DEFAULT_PER_SECOND = SCAN_REQUESTS_PER_SECOND;

/**
 * 抓取全部买单角色及每个角色的委托明细，并写入缓存。
 */
export async function runOrderScan(options?: {
  workers?: number;
  /** 每秒最多放行多少个只读请求 */
  perSecond?: number;
  onProgress?: (current: number, total: number) => void;
  signal?: AbortSignal;
}): Promise<OrderScanResult> {
  const response = await getAllUserBids(200, options?.signal);
  if (response.State !== 0) {
    throw new Error(response.Message ?? '获取全部买单失败');
  }

  const characters = response.Value;
  const nameById = new Map<number, string>();
  characters.forEach((item) => {
    nameById.set(
      item.CharacterId,
      item.Name || `#${item.CharacterId}`,
    );
  });

  const tradingByCharacter = new Map<
    number,
    UserTradingValue
  >();
  let cursor = 0;
  let done = 0;
  let failed = 0;
  const total = characters.length;
  const workerCount = Math.min(
    Math.max(1, options?.workers ?? DEFAULT_WORKERS),
    Math.max(1, total),
  );

  const limit = createRateLimiter(
    options?.perSecond ?? DEFAULT_PER_SECOND,
  );

  const workers = Array.from(
    { length: workerCount },
    async () => {
      while (!options?.signal?.aborted) {
        const index = cursor;
        cursor += 1;
        if (index >= total) return;

        const character = characters[index];
        try {
          await limit();
          if (options?.signal?.aborted) return;
          const trading = await getUserTrading(
            character.CharacterId, options?.signal,
          );
          if (trading.State === 0 && Array.isArray(trading.Value?.Bids)) {
            tradingByCharacter.set(
              character.CharacterId,
              trading.Value,
            );
          } else {
            failed += 1;
          }
        } catch {
          failed += 1;
        }
        if (options?.signal?.aborted) return;
        done += 1;
        options?.onProgress?.(Math.min(done, total), total);
      }
    },
  );

  await Promise.all(workers);
  const aborted = options?.signal?.aborted === true;
  // 中断或有角色读取失败都视为不完整结果，绝不写进复用缓存。
  const complete = !aborted && failed === 0 && done === total;
  const result = makeResult(
    { characters, tradingByCharacter, nameById },
    complete,
    failed,
  );
  if (complete) cached = result;
  return result;
}
