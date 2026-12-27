import {
  CharacterDetail,
  getCharacterDepth,
  getCharacterTemples,
  searchCharacter,
} from '@/api/character';
import {
  getUserAssets,
  getUserTemples,
  getUserTrading,
} from '@/api/user';
import { InputNumber } from '@/components/input-number';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import BadgeLevel from '@/components/ui/badge-level';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useDebounce } from '@/hooks/use-debounce';
import { getBatchSize, getRatio, splitChunks, unitsForShares } from './plan';
import { executeBoost } from './execute';
import {
  cn,
  decodeHTMLEntities,
  formatInteger,
  getAvatarUrl,
  notifyError,
  urlEncode,
} from '@/lib/utils';
import { ArrowRight, CircleAlert, Layers, LoaderCircle, Play, ScrollText, Search as SearchIcon, Settings2, Sparkles, Square, Target } from '@/tools/icons';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from '@/lib/toast';
import { EmptyState, SectionCard, StatCard, ToolHeader } from '@/tools/ui-bits';

/** 配置持久化键 */
const CONFIG_KEY = 'tinygrail-magic:stardust-boost';
/** 默认单次最多消耗活股数 */
const DEFAULT_MAX_SHARES = 640;
/** 我的固定资产（圣殿）读数 */
interface MyTempleAssets {
  /** 当前固定资产 Assets */
  current: number;
  /** 固定资产上限 Sacrifices */
  total: number;
}

/** 我的用户 ID / 用户名缓存：整个会话只拉一次 */
let cachedMe: { id: number; name: string } | null = null;
const getMe = async () => {
  if (cachedMe) return cachedMe;
  const res = await getUserAssets();
  if (res.State === 0 && res.Value) {
    cachedMe = { id: res.Value.Id, name: res.Value.Name };
  }
  return cachedMe;
};

/** 我的圣殿列表每页条数（与官网圣殿页一致） */
const TEMPLE_PAGE_SIZE = 24;
/** 最多翻多少页，防止接口异常时死循环 */
const MAX_TEMPLE_PAGES = 50;

/**
 * 读取「我」在指定角色上的固定资产。
 *
 * 关键：不能只用 keyword 查第一页 —— 圣殿列表是分页的，
 * 目标角色的圣殿（尤其是零级塔）很可能排在第二页之后，
 * 只查第一页会永远找不到，界面就一直停在「读取中」。
 *
 * 所以这里**逐页翻完我的圣殿列表**，按 CharacterId 精确匹配；
 * 翻页失败时再用「该角色全部圣殿 + 我的用户 ID」兜底。
 * 都找不到返回 null（由调用方区分「未建塔」与「读取失败」）。
 */
const fetchMyTemple = async (
  characterId: number,
  signal: AbortSignal,
): Promise<MyTempleAssets | null> => {
  const me = await getMe();
  if (!me) throw new Error('读取用户信息失败');

  for (let page = 1; page <= MAX_TEMPLE_PAGES; page++) {
    signal.throwIfAborted();
    let res;
    try {
      res = await getUserTemples(
        me.name,
        page,
        TEMPLE_PAGE_SIZE,
      );
    } catch {
      break; // 网络异常，转全量兜底
    }
    if (res.State !== 0 || !res.Value) break;
    const items = res.Value.Items ?? [];
    const found = items.find(
      (item) => item.CharacterId === characterId,
    );
    if (found) {
      return {
        current: found.Assets,
        total: found.Sacrifices,
      };
    }
    // 翻完所有页就停，不再请求空页
    if (
      items.length === 0 ||
      page >= (res.Value.TotalPages || 1)
    ) {
      return null; // 我的圣殿里确实没有这个角色 = 未建塔
    }
  }

  // 两路查询都失败时不能误报「未建塔」。
  signal.throwIfAborted();
  const res = await getCharacterTemples(characterId);
  if (res.State !== 0 || !Array.isArray(res.Value)) {
    throw new Error(res.Message || '读取角色圣殿失败');
  }
  const found = res.Value.find(
    (item) => item.UserId === me.id || item.Name === me.name,
  );
  return found ? { current: found.Assets, total: found.Sacrifices } : null;
};

interface BoostConfig {
  price: number;
  /** 单次最多消耗多少活股（按效率比整数批消耗） */
  maxShares: number;
  useMarket: boolean;
}

interface LogEntry {
  id: number;
  time: string;
  status: 'info' | 'success' | 'failed';
  message: string;
}

const defaultConfig: BoostConfig = {
  price: 0,
  maxShares: DEFAULT_MAX_SHARES,
  useMarket: true,
};

/**
 * 读取配置，兼容旧版（batch / maxBatches）。
 * 旧版每批 33 股 × 上限 20 批 ≈ 660 股，迁移为 640 股（20 × 32）。
 */
const loadConfig = (): BoostConfig => {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return defaultConfig;
    const parsed = JSON.parse(raw) as Partial<BoostConfig> & {
      batch?: number;
      maxBatches?: number;
    };
    const legacyShares =
      parsed.batch && parsed.maxBatches
        ? Math.floor(parsed.batch) * Math.floor(parsed.maxBatches)
        : null;
    return {
      price: parsed.price ?? defaultConfig.price,
      maxShares:
        parsed.maxShares ??
        (legacyShares && legacyShares > 0
          ? legacyShares
          : defaultConfig.maxShares),
      useMarket: parsed.useMarket ?? defaultConfig.useMarket,
    };
  } catch {
    return defaultConfig;
  }
};

/**
 * 角色选择器
 */
function CharacterPicker({
  label,
  selected,
  onSelect,
  showAssets = false,
  refreshKey = 0,
}: {
  label: string;
  selected: CharacterDetail | null;
  onSelect: (character: CharacterDetail | null) => void;
  /** 目标角色显示固定资产（Assets/Sacrifices），否则显示持股 */
  showAssets?: boolean;
  refreshKey?: number;
}) {
  const [keyword, setKeyword] = useState('');
  const debouncedKeyword = useDebounce(keyword, 800);
  const [results, setResults] = useState<CharacterDetail[]>([]);
  const [assets, setAssets] = useState<MyTempleAssets | null>(
    null,
  );
  const [assetsLoading, setAssetsLoading] = useState(false);
  /** not-found = 我的圣殿里确实没有该角色；failed = 接口失败/超时 */
  const [assetsError, setAssetsError] = useState<
    'not-found' | 'failed' | null
  >(null);
  /** 手动重试计数 */
  const [assetsRetry, setAssetsRetry] = useState(0);

  // 目标角色：读取「我」在该角色上的固定资产。
  // fetchMyTemple 会翻完我的圣殿列表（含第二页以后的零级塔），
  // 不再只查第一页，也不会因为找不到就一直停在「读取中」。
  useEffect(() => {
    if (!showAssets || !selected) {
      setAssets(null);
      setAssetsError(null);
      setAssetsLoading(false);
      return;
    }
    const characterId = selected.CharacterId;
    setAssets(null);
    setAssetsError(null);
    setAssetsLoading(true);

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      setAssetsLoading(false);
      setAssetsError('failed');
    }, 15000);

    fetchMyTemple(characterId, controller.signal)
      .then((temple) => {
        if (controller.signal.aborted) return;
        setAssetsLoading(false);
        if (temple) {
          setAssets(temple);
        } else {
          setAssetsError('not-found');
        }
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setAssets(null);
        setAssetsLoading(false);
        setAssetsError('failed');
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [showAssets, selected, assetsRetry, refreshKey]);

  useEffect(() => {
    const query = debouncedKeyword.trim();
    if (!query) {
      setResults([]);
      return;
    }

    let cancelled = false;
    searchCharacter(urlEncode(query))
      .then((response) => {
        if (cancelled) return;
        setResults(
          response.State === 0
            ? response.Value.slice(0, 5)
            : [],
        );
      })
      .catch(() => {
        if (!cancelled) setResults([]);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedKeyword]);

  if (selected) {
    return (
      <div className="flex flex-row items-center gap-x-2 rounded-lg border p-2">
        <Avatar className="size-8 rounded-full">
          <AvatarImage
            className="object-cover object-top"
            src={getAvatarUrl(selected.Icon)}
            alt={decodeHTMLEntities(selected.Name)}
          />
          <AvatarFallback className="rounded-lg">
            C
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-x-1 text-sm font-semibold">
            <span className="truncate">
              #{selected.CharacterId}「
              {decodeHTMLEntities(selected.Name)}」
            </span>
            <BadgeLevel
              level={selected.Level}
              zeroCount={selected.ZeroCount}
            />
          </div>
          <div className="text-xs text-muted-foreground">
            {showAssets ? (
              assets ? (
                <>
                  固定资产：
                  <span className="tabular-nums">
                    {formatInteger(assets.current)} /{' '}
                    {formatInteger(assets.total)}
                  </span>
                  <span className="ml-1 opacity-70">
                    （可补{' '}
                    {formatInteger(
                      Math.max(0, assets.total - assets.current),
                    )}
                    ）
                  </span>
                  {assets.total === 0 && (
                    <span className="ml-1 text-amber-500">
                      零级塔，上限为 0
                    </span>
                  )}
                </>
              ) : assetsLoading ? (
                '固定资产读取中…（逐页查询我的圣殿）'
              ) : (
                <button
                  type="button"
                  onClick={() => setAssetsRetry((n) => n + 1)}
                  className="underline decoration-dotted underline-offset-2 hover:text-foreground"
                >
                  {assetsError === 'not-found'
                    ? '我的圣殿中未找到该角色（可能未建塔），点击重试'
                    : '固定资产读取失败或超时，点击重试'}
                </button>
              )
            ) : (
              <>
                持股：{formatInteger(selected.UserAmount ?? 0)}
              </>
            )}
          </div>
        </div>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            setKeyword('');
            setResults([]);
            onSelect(null);
          }}
        >
          重选
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-y-1">
      <div className="relative">
        <Input
          className="ps-9"
          aria-label={label}
          placeholder={`搜索${label}`}
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <SearchIcon
          width={16}
          height={16}
          className="pointer-events-none absolute inset-y-0 start-0 my-auto ms-3 text-muted-foreground/80"
        />
      </div>
      {results.length > 0 && (
        <div className="flex flex-col rounded-lg border p-1">
          {results.map((character) => (
            <button
              type="button"
              key={character.CharacterId}
              className="flex cursor-pointer flex-row items-center gap-x-1.5 rounded-sm p-1 hover:bg-accent"
              onClick={() => onSelect(character)}
            >
              <Avatar className="size-7 rounded-full">
                <AvatarImage
                  className="object-cover object-top"
                  src={getAvatarUrl(character.Icon)}
                  alt={decodeHTMLEntities(character.Name)}
                />
                <AvatarFallback className="rounded-lg">
                  C
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 items-center gap-x-1 text-xs font-semibold">
                <span className="truncate">
                  #{character.CharacterId}「
                  {decodeHTMLEntities(character.Name)}」
                </span>
                <BadgeLevel
                  level={character.Level}
                  zeroCount={character.ZeroCount}
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * 星光碎片：把指定角色的股数补充给另一个角色的塔数
 *
 * 执行流程：
 * 1. 生成计划：单次消耗上限内按 ratio+1 股分批（含余数单），超过上限的部分合并成一张大单；
 *    逐张上架并校验可用活股归零
 * 2. 循环：撤销一张卖单 → 使用一次星光碎片（若发现游离活股则先补上架）
 * 3. 收尾取消上限外的大单
 */
export function StardustBoostDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  // 消耗角色
  const [source, setSource] = useState<CharacterDetail | null>(
    null,
  );
  // 目标角色
  const [target, setTarget] = useState<CharacterDetail | null>(
    null,
  );
  // 配置
  const [config, setConfig] =
    useState<BoostConfig>(defaultConfig);
  // 消耗角色可用活股
  const [available, setAvailable] = useState(0);
  // 执行状态
  const [refreshKey, setRefreshKey] = useState(0);
  const [running, setRunning] = useState(false);
  // 执行记录
  const [logs, setLogs] = useState<LogEntry[]>([]);
  // 停止标记
  const stopRef = useRef(false);
  // 记录自增 ID
  const logIdRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    setConfig(loadConfig());
    setLogs([]);
  }, [open]);

  const updateConfig = (patch: Partial<BoostConfig>) => {
    setConfig((current) => {
      const next = { ...current, ...patch };
      try {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(next));
      } catch {
        // 忽略存储失败
      }
      return next;
    });
  };

  const appendLog = (
    status: LogEntry['status'],
    message: string,
  ) => {
    logIdRef.current += 1;
    setLogs((current) =>
      [
        {
          id: logIdRef.current,
          time: new Date().toLocaleTimeString('zh-CN', {
            hour12: false,
          }),
          status,
          message,
        },
        ...current,
      ].slice(0, 300),
    );
  };

  useEffect(() => {
    if (!open || !source) {
      setAvailable(0);
      return;
    }

    let cancelled = false;
    getUserTrading(source.CharacterId)
      .then((response) => {
        if (!cancelled) setAvailable(response.State === 0 ? response.Value.Amount : 0);
      })
      .catch(() => {
        if (!cancelled) setAvailable(0);
      });

    return () => {
      cancelled = true;
    };
  }, [source, refreshKey, open]);

  const ratio = useMemo(
    () => (source && target ? getRatio(source, target) : null),
    [source, target],
  );
  // 本次上架方案：上限内按 ratio+1 分批 + 余数，超上限部分合并成一张大单冻结
  const chunkPlan = useMemo(
    () =>
      ratio === null
        ? []
        : splitChunks(available, ratio, config.maxShares),
    [available, ratio, config.maxShares],
  );
  // 上限内会被实际消耗的卖单张数（上限外的单收尾时撤掉）
  const consumableChunks = useMemo(() => {
    let remaining = config.maxShares;
    const list: number[] = [];
    for (const shares of chunkPlan) {
      if (shares > remaining) continue;
      remaining -= shares;
      list.push(shares);
    }
    return list;
  }, [chunkPlan, config.maxShares]);
  // 预计只算上限内会被实际消耗的部分
  const expectedUnits = useMemo(
    () =>
      ratio === null
        ? 0
        : consumableChunks.reduce(
            (sum, shares) =>
              sum + unitsForShares(shares, ratio),
            0,
          ),
    [consumableChunks, ratio],
  );
  // 超过单次消耗上限的部分：合并成一张大单冻结
  const cappedShares = Math.min(
    available,
    config.maxShares,
  );
  const overflowShares = Math.max(
    0,
    available - cappedShares,
  );

  const handleStop = () => {
    stopRef.current = true;
    appendLog('info', '已请求停止，当前步骤结束后停止');
  };

  const handleRun = async () => {
    if (running) return;
    if (!source || !target) {
      notifyError('请先选择消耗角色和目标角色');
      return;
    }
    if (source.CharacterId === target.CharacterId) {
      notifyError('消耗角色和目标角色不能相同');
      return;
    }
    if (!Number.isFinite(config.price) || config.price <= 0) {
      notifyError('请填写大于 0 的上架价格');
      return;
    }
    if (!Number.isSafeInteger(config.maxShares) || config.maxShares <= 0) {
      notifyError('单次消耗股数上限必须大于 0');
      return;
    }
    if (ratio === null || !Number.isFinite(ratio) || ratio <= 0) {
      notifyError('效率比无效，无法执行');
      return;
    }
    if (config.maxShares < getBatchSize(ratio)) {
      notifyError(
        `单次消耗股数上限不能低于每批股数 ${getBatchSize(ratio)}，否则一批也换不到固定资产`,
      );
      return;
    }

    stopRef.current = false;
    setRunning(true);
    setLogs([]);
    logIdRef.current = 0;

    try {
      // 安全校验：上架价必须高于当前最高买价，否则会被立刻买走
      if (config.useMarket) {
        const depth = await getCharacterDepth(
          source.CharacterId,
        );
        if (depth.State !== 0) {
          throw new Error(depth.Message || '获取盘口深度失败');
        }
        const highestBid = depth.Value.Bids.reduce(
          (max, bid) => Math.max(max, bid.Price),
          0,
        );
        if (!Number.isFinite(highestBid)) throw new Error('最高买价异常，已中止');
        if (highestBid > 0 && config.price <= highestBid) {
          throw new Error(
            `上架价 ₵${config.price} 不高于当前最高买价 ₵${highestBid}，会被立刻买走，已中止`,
          );
        }
        appendLog(
          'info',
          `盘口最高买价 ₵${highestBid}，上架价 ₵${config.price}，价差安全`,
        );
      }

      const result = await executeBoost({
        sourceId: source.CharacterId,
        targetId: target.CharacterId,
        ratio,
        ...config,
        stopped: () => stopRef.current,
        log: appendLog,
      });
      const status = stopRef.current ? '已停止' : '执行结束';
      appendLog('success', `${status}，上架 ${result.listed} 张，消耗 ${result.batches} 批 / ${result.shares} 股`);
      toast.info(status);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : '执行失败';
      appendLog('failed', message);
      notifyError(`${message}。请核对持股及临时卖单。`);
    } finally {
      setRefreshKey((key) => key + 1);
      setRunning(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => {
      if (!next && running) {
        toast.info('请先停止执行，等临时卖单撤回后再关闭');
        return;
      }
      onOpenChange(next);
    }}>
      <DialogContent data-tool="stardust" aria-label="星光碎片" className="sm:max-w-2xl">
        <ToolHeader icon={Sparkles} title="星光碎片" description="分批上架活股，逐单撤回并使用碎片。超出上限的部分只冻结，结束后撤回。" />
        <div className="tg-body">
          <fieldset disabled={running} className="tg-settings">
            <SectionCard icon={Target} title="角色">
              <div className="tg-characters">
                <div className="space-y-1.5">
                  <Label className="text-xs">消耗角色</Label>
                  <CharacterPicker
                    label="消耗角色"
                    selected={source}
                    onSelect={setSource}
                  />
                </div>
                <div className="flex items-center justify-center gap-x-1 text-xs text-muted-foreground">
                  <ArrowRight className="size-4" />
                  {ratio !== null && (
                    <span>效率比 {ratio}:1</span>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">目标角色</Label>
                  <CharacterPicker
                    label="目标角色"
                    selected={target}
                    onSelect={setTarget}
                    refreshKey={refreshKey}
                    showAssets
                  />
                </div>
              </div>
            </SectionCard>
            <SectionCard icon={Settings2} title="执行配置">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="space-y-1">
                  <Label className="text-xs">上架价格</Label>
                  <InputNumber
                    aria-label="上架价格"
                    value={config.price}
                    minValue={0}
                    onChange={(value) =>
                      updateConfig({ price: Number(value) || 0 })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">每批股数（自动）</Label>
                  <div className="flex h-9 items-center rounded-md border bg-muted/30 px-3 text-sm tabular-nums">
                    {ratio === null ? '—' : getBatchSize(ratio)}
                    <span className="ml-1 text-xs text-muted-foreground">
                      {ratio === null ? '选择角色后计算' : `股 · 每批 +${ratio === 1 ? 1 : 2} 固定资产`}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">
                    单次消耗股数上限
                  </Label>
                  <InputNumber
                    aria-label="单次消耗股数上限"
                    value={config.maxShares}
                    minValue={1}
                    onChange={(value) =>
                      updateConfig({
                        maxShares:
                          Math.floor(Number(value)) || 0,
                      })
                    }
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Switch
                  aria-label="校验上架价高于最高买价"
                  checked={config.useMarket}
                  onCheckedChange={(checked) =>
                    updateConfig({ useMarket: checked })
                  }
                />
                <span className="text-xs text-muted-foreground">
                  校验上架价高于最高买价
                  <span className="ml-2 text-amber-400">关闭后可能立即成交</span>
                </span>
              </div>
            </SectionCard>
          </fieldset>
          <SectionCard icon={Layers} title="上架计划" bodyClassName="text-xs">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <StatCard
                icon={Layers}
                label="可用活股"
                value={formatInteger(available)}
              />
              <StatCard
                icon={Square}
                label="上架卖单张数"
                value={formatInteger(chunkPlan.length)}
              />
              <StatCard
                icon={Play}
                label="上限内消耗批数"
                value={formatInteger(consumableChunks.length)}
              />
              <StatCard
                icon={Target}
                label="预计增加固定资产"
                tone="success"
                value={formatInteger(expectedUnits)}
              />
            </div>
            {chunkPlan.length > 0 && (
              <div className="mt-2 break-all rounded-lg border border-border/50 bg-muted/20 p-2 text-[11px] tabular-nums">
                上架方案：
                {chunkPlan.length <= 12
                  ? chunkPlan.join(' + ')
                  : `${chunkPlan.slice(0, 10).join(' + ')} + … + ${chunkPlan[chunkPlan.length - 1]}`}
                <span className="ml-1 text-muted-foreground">
                  = {formatInteger(available)} 股 /{' '}
                  {chunkPlan.length} 张（
                  {overflowShares > 0
                    ? `上限内按 ${ratio === null ? '—' : getBatchSize(ratio)} 股一批细分，超出的 ${formatInteger(overflowShares)} 股合并为一张大单冻结`
                    : `全部可用活股按 ${ratio === null ? '—' : getBatchSize(ratio)} 股一批（含余数单）`}
                  ）
                </span>
              </div>
            )}
            <div className="mt-2 flex items-start gap-x-1 text-muted-foreground">
              <CircleAlert className="mt-0.5 size-3 shrink-0" />
              <span>
                {ratio === null ? '请选择消耗角色和目标角色。'
                  : config.maxShares < getBatchSize(ratio) ? `请将消耗上限调至至少 ${getBatchSize(ratio)} 股。`
                  : `本次最多消耗 ${formatInteger(cappedShares)} 股，预计增加 ${formatInteger(expectedUnits)} 点固定资产，以实际结果为准。`}
                原有卖单不参与本次操作。
              </span>
            </div>
          </SectionCard>

          <div className="flex flex-row gap-x-2">
            <Button
              className="flex-1"
              disabled={running}
              onClick={handleRun}
            >
              {running ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <Play />
              )}
              开始执行
            </Button>
            <Button
              className="flex-1"
              variant="secondary"
              disabled={!running}
              onClick={handleStop}
            >
              <Square />
              停止
            </Button>
          </div>

          <SectionCard icon={ScrollText} title="执行记录" hint={running ? '执行中' : undefined}>
            {logs.length === 0 ? (
              <EmptyState
                icon={ScrollText}
                title="暂无记录"
                hint="开始执行后会在这里显示日志"
                className="border-0"
              />
            ) : (
              <div className="flex max-h-40 flex-col gap-1 overflow-y-auto rounded-lg border border-border/50 p-2">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className={cn(
                      'flex flex-row gap-x-2 text-xs',
                      {
                        'text-emerald-400':
                          log.status === 'success',
                        'text-red-400': log.status === 'failed',
                        'text-muted-foreground':
                          log.status === 'info',
                      },
                    )}
                  >
                    <span className="shrink-0 opacity-70">
                      {log.time}
                    </span>
                    <span className="min-w-0 break-all">
                      {log.message}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
        </div>
      </DialogContent>
    </Dialog>
  );
}
