import type { TempleItem } from '@/api/character';
import { useGuidepost } from '@/api/magic-item';
import { currentAccount, readMyTemples, templePage } from './my-temples';
import { checkTarget, type GuidepostTarget } from './guidepost-market';
import { recordGuidepost } from './guidepost-history';

export const ASSET_COST = 100;

export interface GuidepostSource {
  owner: number;
  page: number;
  id: number;
  name: string;
  level: number;
  refine: number;
  assets: number;
  capacity: number;
  missing: number;
}

export function filterGuidepostSources(sources: GuidepostSource[], query: string, refined = true) {
  const keyword = query.trim();
  return sources.filter(s => (!refined || s.refine >= 10) &&
    (s.name.includes(keyword) || String(s.id).includes(keyword)));
}

function eligible(t: TempleItem, owner: number, level: number) {
  return t.UserId === owner && Number.isSafeInteger(t.CharacterId) && t.CharacterId > 0 &&
    Number.isInteger(t.CharacterLevel) && t.CharacterLevel >= 0 && t.CharacterLevel + 2 >= level &&
    Number.isSafeInteger(t.Assets) && t.Assets >= ASSET_COST &&
    Number.isSafeInteger(t.Sacrifices) && t.Sacrifices > 0;
}

export async function guidepostSources(targetLevel: number, signal: AbortSignal,
  progress: (page: number, pages: number) => void) {
  const { owner, temples } = await readMyTemples(signal, progress);
  const sources: GuidepostSource[] = [];
  for (const { temple: t, page } of temples.values()) {
    if (!eligible(t, owner, targetLevel)) continue;
    sources.push({
      owner, page, id: t.CharacterId, name: t.CharacterName || t.Name || '#' + t.CharacterId,
      level: t.CharacterLevel, refine: t.Refine || 0, assets: t.Assets, capacity: t.Sacrifices,
      missing: Math.max(0, t.Sacrifices - t.Assets),
    });
  }
  return sources.sort((a, b) => a.missing - b.missing || b.refine - a.refine ||
    b.assets - a.assets || a.id - b.id);
}

let submitting = false;

// 写操作不重试。使用前重新读取选中圣殿所在页，按角色编号校验，禁止按行号扣除。
export async function castGuidepost(source: GuidepostSource, target: GuidepostTarget, minimum: number) {
  if (submitting) throw new Error('正在使用道标，请勿重复提交');
  submitting = true;
  try {
    const me = await currentAccount();
    if (me.Id !== source.owner) throw new Error('登录账号已切换，请重新选择');
    const [page, live] = await Promise.all([
      templePage(me.Name, source.page), checkTarget(target.characterId, minimum),
    ]);
    const temple = page.Items.find(t => t.CharacterId === source.id);
    if (!temple || !eligible(temple, me.Id, live.level) || temple.Assets !== source.assets ||
        temple.CharacterLevel !== source.level || temple.Sacrifices !== source.capacity) {
      throw new Error('消耗角色的固定资产、等级或位置已变化，请重新选择');
    }
    if (live.level !== target.level || live.price < target.price) {
      throw new Error('目标等级变化或最高买价下降，请重新确认行情');
    }
    const response = await useGuidepost(source.id, live.characterId).catch(() => null);
    if (!response || !Number.isInteger(response.State)) {
      throw new Error('道标提交结果未知，请核对道具和持股后再操作，切勿重复提交');
    }
    if (response.State !== 0) throw new Error(response.Message || '使用道标失败，请核对道具和今日次数');
    const amount = response.Value?.Amount;
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      return (response.Message || '道标已使用') + '，未返回有效股数，本次未计入周统计';
    }
    const saved = recordGuidepost(me.Id, amount, live.price);
    return '道标成功，获得「' + live.name + '」' + amount + ' 股' +
      (saved ? '' : '，本次周统计未能保存');
  } finally {
    submitting = false;
  }
}
