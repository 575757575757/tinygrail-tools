import { auctionPeriod } from './weekly-history';

export interface GuidepostWeek {
  week: string;
  shares: number;
  cents: number;
}

export const guidepostKey = (owner: number) => 'tinygrail-magic:guidepost-weeks:' + owner;

function storedWeeks(owner: number): GuidepostWeek[] {
  const raw = localStorage.getItem(guidepostKey(owner));
  if (!raw) return [];
  const weeks: GuidepostWeek[] = JSON.parse(raw);
  if (!Array.isArray(weeks) || weeks.some(item =>
    !item || !/^\d{4}-\d\d-\d\d$/.test(item.week) || auctionPeriod(item.week) !== item.week ||
    !Number.isSafeInteger(item.shares) || item.shares <= 0 ||
    !Number.isSafeInteger(item.cents) || item.cents <= 0)) {
    throw new Error('道标周统计数据异常');
  }
  return weeks;
}

// 同期多次命中累加，按每次提交前核实的最高买价折算，后续扫描不重估。
export function recordGuidepost(owner: number, shares: number, price: number, time = new Date().toISOString()) {
  const cents = Math.round(price * 100) * shares;
  if (!Number.isSafeInteger(owner) || owner <= 0 || !Number.isSafeInteger(shares) || shares <= 0 ||
      !Number.isSafeInteger(cents) || cents <= 0) return false;
  try {
    const week = auctionPeriod(time);
    const weeks = storedWeeks(owner);
    const row = weeks.find(item => item.week === week);
    if (row) {
      row.shares += shares;
      row.cents += cents;
    } else {
      weeks.push({ week, shares, cents });
    }
    localStorage.setItem(guidepostKey(owner), JSON.stringify(weeks));
    return true;
  } catch {
    // 写入失败不能把已经完成的道标报告为失败，避免用户再次提交。
    return false;
  }
}

export function guidepostWeeks(owner: number, time = new Date().toISOString()): GuidepostWeek[] | null {
  try {
    const current = auctionPeriod(time);
    const byWeek = new Map(storedWeeks(owner).map(row => [row.week, row]));
    const first = [...byWeek.keys()].sort()[0];
    if (!first) return [];
    // 图上补齐未使用道标的周，零值不写入存储。
    const weeks: GuidepostWeek[] = [];
    for (let at = Date.parse(first); at <= Date.parse(current); at += 7 * 86400000) {
      const week = new Date(at).toISOString().slice(0, 10);
      weeks.push(byWeek.get(week) ?? { week, shares: 0, cents: 0 });
    }
    return weeks;
  } catch {
    return null;
  }
}
