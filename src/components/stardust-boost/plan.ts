import type { CharacterDetail } from '@/api/character';

/**
 * 每批股数：
 * - ratio = 1（效率比 1:1）：1 股就换 1 点固定资产，每批 1 股。
 * - ratio ≥ 2：唯一能触发 2 点档位的批量是 ratio+1 股
 *   （可用股数恰好 33 时可全部使用得 2 点；超过 33 会退化成按 32 换 1）。
 *   所以每批必须是 ratio+1，多投反而按 32:1 算，浪费。
 */
export const getBatchSize = (ratio: number) =>
  ratio <= 1 ? 1 : ratio + 1;

/**
 * 生成上架计划：
 * - 单次消耗上限内的部分按 getBatchSize(ratio) 细分（每批 ratio+1 股 + 余数单），
 *   这些单会在消耗阶段逐张撤销并使用碎片；
 * - 超过上限的额外股数合并成**一张**大单，只用于冻结（否则使用碎片时
 *   可用活股超过 ratio+1 会退化成 ratio:1），收尾时整张撤回。
 * 无论哪种方式，最终可用活股都必须归零。
 */
export const splitChunks = (
  available: number,
  ratio: number,
  maxShares: number,
): number[] => {
  if (ratio <= 0 || available <= 0 || maxShares <= 0) return [];
  const batch = getBatchSize(ratio);
  const capped = Math.min(available, maxShares);
  const chunks: number[] = [];
  let rest = capped;
  while (rest >= batch) {
    chunks.push(batch);
    rest -= batch;
  }
  if (rest > 0) chunks.push(rest);
  const overflow = available - capped;
  if (overflow > 0) chunks.push(overflow);
  return chunks;
};

/** 一批股数按 ceil(股数 / 效率比) 能换到的固定资产数（=2 表示触发档位） */
export const unitsForShares = (shares: number, ratio: number) =>
  ratio <= 0 ? 0 : Math.ceil(shares / ratio);

/**
 * 效率比：消耗角色等级 + 1 >= 目标圣殿等级 时为 1:1，
 * 否则为 min(2^(目标等级 - 消耗等级 - 1), 32)
 */
export const getRatio = (
  source: CharacterDetail,
  target: CharacterDetail,
) => {
  if (source.Level + 1 >= target.Level) return 1;
  return Math.min(
    Math.pow(2, target.Level - source.Level - 1),
    32,
  );
};
