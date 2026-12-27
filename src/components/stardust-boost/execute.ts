import { useStardust } from '@/api/magic-item';
import { askCharacter, cancelAskOrder, getUserTrading } from '@/api/user';
import { getBatchSize, splitChunks, unitsForShares } from './plan';

interface BoostOptions {
  sourceId: number;
  targetId: number;
  ratio: number;
  price: number;
  maxShares: number;
  stopped: () => boolean;
  log: (status: 'info' | 'success' | 'failed', message: string) => void;
}

const wait = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** 只操作本轮已确认的订单。接口不返回单号，通过相邻两次委托列表确认新单。 */
export async function executeBoost({
  sourceId, targetId, ratio, price, maxShares, stopped, log,
}: BoostOptions) {
  const owned = new Map<number, { amount: number; freezeOnly: boolean }>();
  const result = { listed: 0, batches: 0, shares: 0 };
  const batch = getBatchSize(ratio);

  async function readTrading() {
    const response = await getUserTrading(sourceId);
    if (response.State !== 0 || !Array.isArray(response.Value?.Asks) ||
        !Number.isSafeInteger(response.Value.Amount) || response.Value.Amount < 0) {
      throw new Error(response.Message || '读取可用持股或卖单失败');
    }
    return response.Value;
  }

  async function listAllAvailable() {
    let before = await readTrading();
    if (before.Amount === 0) {
      if (!result.listed && !stopped()) throw new Error('消耗角色没有可用活股');
      return;
    }
    const remaining = maxShares - result.shares;
    const chunks = splitChunks(before.Amount, ratio, remaining);
    log('info', `每批 ${batch} 股，计划上架 ${chunks.length} 张，共 ${before.Amount} 股`);
    const hasOverflow = before.Amount > remaining;
    for (const [index, amount] of chunks.entries()) {
      if (stopped()) return;
      if (before.Amount < amount) throw new Error('可用持股已变化，停止上架');
      const previous = new Set(before.Asks.map((ask) => ask.Id));
      // 即使收到停止请求，也先核对在途委托，确保能收尾。
      const response = await askCharacter(sourceId, price, amount);
      if (response.State !== 0) throw new Error(response.Message || '上架失败');
      await wait(200);
      const after = await readTrading();
      const matches = after.Asks.filter((ask) =>
        !previous.has(ask.Id) && ask.Price === price && ask.Amount === amount,
      );
      if (matches.length !== 1 || !Number.isSafeInteger(matches[0].Id)) {
        throw new Error('无法唯一确认新卖单，已停止，请核对卖单');
      }
      const id = matches[0].Id;
      owned.set(id, { amount, freezeOnly: hasOverflow && index === chunks.length - 1 });
      result.listed++;
      log('info', `上架 #${id} · ${amount} 股，剩余可用 ${after.Amount} 股`);
      // 本次上架后的实时读数同时作为下一张的上架前校验。
      before = after;
    }
    if (before.Amount !== 0) throw new Error(`仍有 ${before.Amount} 股未冻结，已停止`);
  }

  async function cancel(id: number) {
    const response = await cancelAskOrder(id);
    if (response.State !== 0) throw new Error(response.Message || '撤回卖单失败');
    owned.delete(id);
  }

  let failure: unknown;
  try {
    await listAllAvailable();
    while (!stopped() && owned.size > 0 && result.shares < maxShares) {
      const trading = await readTrading();
      if (stopped()) break;
      if (trading.Amount > 0) {
        log('info', `检测到 ${trading.Amount} 股未冻结，先补上架`);
        await listAllAvailable();
        continue;
      }
      const asks = trading.Asks.filter((ask) => owned.has(ask.Id))
        .sort((a, b) => a.Id - b.Id);
      if (asks.length !== owned.size) throw new Error('临时卖单已变化，请检查成交记录');
      const ask = asks[0];
      const planned = owned.get(ask.Id)!;
      if (planned.freezeOnly || result.shares + ask.Amount > maxShares) break;
      if (ask.Amount !== planned.amount || ask.Price !== price) {
        throw new Error('临时卖单价格或股数已变化，已停止');
      }
      await cancel(ask.Id);
      if (stopped()) break;
      const response = await useStardust(sourceId, targetId, ask.Amount);
      if (response.State !== 0) throw new Error(response.Message || '星光碎片使用失败');
      result.batches++;
      result.shares += ask.Amount;
      log('success', `第 ${result.batches} 批 · ${ask.Amount} 股，预计固定资产 +${unitsForShares(ask.Amount, ratio)}`);
      if (owned.size && !stopped()) await wait(300);
    }
  } catch (error) {
    failure = error;
  } finally {
    // 无论停止还是异常，都逐张尝试清理。某一张失败不能阻塞其余撤回。
    const failed: number[] = [];
    for (const id of owned.keys()) {
      try {
        await cancel(id);
        log('info', `已撤回临时卖单 #${id}`);
      } catch {
        failed.push(id);
      }
      await wait(200);
    }
    if (failed.length) {
      const reason = failure instanceof Error ? failure.message + '。' : '';
      failure = new Error(`${reason}请手动核对未能撤回的临时卖单 #${failed.join('、#')}`);
    }
  }
  if (failure) throw failure;
  return result;
}
