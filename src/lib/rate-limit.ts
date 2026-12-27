/**
 * 简单限速器：把请求摊开到「每秒 perSecond 个」。
 *
 * 用法：`const limit = createRateLimiter(100); await limit();` 再发请求。
 * 配合并发池使用时，并发数决定「同时最多几个在飞」，
 * 限速器决定「每秒最多放行几个」，两者共同决定实际速率。
 */
export const createRateLimiter = (perSecond: number) => {
  const interval = perSecond > 0 ? 1000 / perSecond : 0;
  let next = 0;

  return async (): Promise<void> => {
    if (!interval) return;
    const now = Date.now();
    const slot = Math.max(now, next);
    next = slot + interval;
    const wait = slot - now;
    if (wait > 0) {
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  };
};

/** 只读查询的请求上限。12 个并发窗口，每秒均匀放行 24 次。 */
export const SCAN_REQUESTS_PER_SECOND = 24;
export const SCAN_WORKERS = 12;

/** 建塔和道标逐项读取市场数据。遇到限流立即停止发放新任务。 */
export async function scanMarketItems(total: number, signal: AbortSignal,
  read: (index: number) => Promise<void>, settled: (index: number, ok: boolean) => void) {
  const limit = createRateLimiter(SCAN_REQUESTS_PER_SECOND);
  let cursor = 0, limited = false;
  async function worker() {
    while (!signal.aborted && !limited && cursor < total) {
      const index = cursor++;
      await limit();
      if (signal.aborted || limited) return;
      let ok = true;
      try {
        await read(index);
      } catch (reason) {
        if (reason instanceof Error && reason.message.startsWith('请求失败：429')) {
          limited = true;
          return;
        }
        ok = false;
      }
      if (!signal.aborted && !limited) settled(index, ok);
    }
  }
  await Promise.all(Array.from({ length: Math.min(SCAN_WORKERS, total) }, worker));
  signal.throwIfAborted();
  return limited;
}
