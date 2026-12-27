// 北京时间周日 00:00 开始新一期，使用 UTC 运算，不受用户本地时区影响。
export function auctionPeriod(time: string) {
  const local = new Date(Date.parse(time) + 8 * 3600000);
  local.setUTCDate(local.getUTCDate() - local.getUTCDay());
  return local.toISOString().slice(0, 10);
}

// 两个工具按同一结算周期归档，兼容旧版乱序记录和同一周多次统计。
export function latestPerWeek<T extends { time: string }>(entries: T[]): T[] {
  const weeks = new Map<string, T>();
  for (const item of entries) {
    if (!item || typeof item.time !== 'string' || !Number.isFinite(Date.parse(item.time))) continue;
    const key = auctionPeriod(item.time);
    const prior = weeks.get(key);
    if (!prior || Date.parse(item.time) > Date.parse(prior.time)) weeks.set(key, item);
  }
  return [...weeks.values()].sort((a, b) => Date.parse(b.time) - Date.parse(a.time));
}
