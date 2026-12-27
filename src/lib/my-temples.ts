import type { TempleItem } from '@/api/character';
import { getUserAssets, getUserTemples } from '@/api/user';

export async function currentAccount(signal?: AbortSignal) {
  const me = await getUserAssets(undefined, signal);
  if (me.State !== 0 || !me.Value?.Name || !me.Value.Id) {
    throw new Error(me.Message || '请先登录小圣杯');
  }
  return me.Value;
}

export async function templePage(name: string, page: number, signal?: AbortSignal) {
  const response = await getUserTemples(encodeURIComponent(name), page, 50, undefined, signal);
  const data = response.Value;
  if (response.State !== 0 || !Array.isArray(data?.Items) ||
      !Number.isSafeInteger(data.TotalPages) || data.TotalPages < 0 ||
      !Number.isSafeInteger(data.TotalItems) || data.TotalItems < 0 ||
      data.TotalPages > data.TotalItems + 1 || data.CurrentPage !== page) {
    throw new Error(response.Message || '读取我的圣殿失败，请重试');
  }
  return data;
}

// 道标与建塔补充共用整份圣殿列表。保留原页码，便于使用道标时复核。
export async function readMyTemples(signal: AbortSignal, progress: (page: number, pages: number) => void) {
  signal.throwIfAborted();
  const me = await currentAccount(signal);
  const temples = new Map<number, { temple: TempleItem; page: number }>();
  let pages = 1, total = 0;
  for (let page = 1; page <= pages; page++) {
    signal.throwIfAborted();
    const data = await templePage(me.Name, page, signal);
    signal.throwIfAborted();
    if (page === 1) {
      pages = data.TotalPages;
      total = data.TotalItems;
    }
    if (data.TotalPages !== pages || data.TotalItems !== total) {
      throw new Error('圣殿列表有变，请重试');
    }
    for (const temple of data.Items) {
      const id = temple.CharacterId;
      if (temple.UserId !== me.Id || !Number.isSafeInteger(id) || id <= 0 || temples.has(id)) {
        throw new Error('圣殿归属异常或分页重复，请重新查询');
      }
      temples.set(id, { temple, page });
    }
    progress(page, Math.max(1, pages));
  }
  signal.throwIfAborted();
  if (temples.size !== total) throw new Error('圣殿列表不完整，请重试');
  return { owner: me.Id, userName: me.Name, temples };
}
