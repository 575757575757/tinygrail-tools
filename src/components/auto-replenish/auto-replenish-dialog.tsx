import type { OrderSnapshotItem } from '@/lib/order-snapshot';
import { useAutoReplenishStore } from '@/store/auto-replenish';
import { ReplenishHistory } from './auto-replenish-extras';
import { InputNumber } from '@/components/input-number';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  cn,
  decodeHTMLEntities,
  formatDateTime,
  notifyError,
} from '@/lib/utils';
import { CircleAlert, LoaderCircle, Pause, RotateCcw, Search, Settings2, ShieldCheck } from '@/tools/icons';
import {
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { toast } from '@/lib/toast';

interface CharacterLimitRowProps {
  characterId: number;
  characterName: string;
  globalMaxPrice: number;
  globalReplacePrice: number;
  globalReplaceShares: number;
}

function CharacterLimitRow({
  characterId,
  characterName,
  globalMaxPrice,
  globalReplacePrice,
  globalReplaceShares,
}: CharacterLimitRowProps) {
  const override = useAutoReplenishStore(
    (state) => state.characterOverrides[characterId],
  );
  const setCharacterOverride = useAutoReplenishStore(
    (state) => state.setCharacterOverride,
  );
  const clearCharacterOverride = useAutoReplenishStore(
    (state) => state.clearCharacterOverride,
  );
  const mode = override?.skip
    ? 'skip'
    : override?.maxPrice != null ||
        override?.replacePrice != null ||
        override?.replaceShares != null
      ? 'custom'
      : 'inherit';
  const [price, setPrice] = useState('');
  const [replacePrice, setReplacePrice] = useState('');
  const [shares, setShares] = useState('');

  useEffect(() => {
    setPrice(
      override?.maxPrice != null
        ? String(override.maxPrice)
        : '',
    );
    setReplacePrice(
      override?.replacePrice != null
        ? String(override.replacePrice)
        : '',
    );
    setShares(
      override?.replaceShares != null
        ? String(override.replaceShares)
        : '',
    );
  }, [
    override?.maxPrice,
    override?.replacePrice,
    override?.replaceShares,
  ]);

  const onModeChange = (nextMode: string) => {
    if (nextMode === 'inherit') {
      clearCharacterOverride(characterId);
      return;
    }
    if (nextMode === 'skip') {
      setCharacterOverride(characterId, {
        skip: true,
        maxPrice: null,
        replacePrice: null,
        replaceShares: null,
      });
      return;
    }
    setCharacterOverride(characterId, {
      skip: false,
      maxPrice: override?.maxPrice ?? globalMaxPrice,
      replacePrice:
        override?.replacePrice ?? globalReplacePrice,
      replaceShares:
        override?.replaceShares ?? globalReplaceShares,
    });
  };

  const saveCustomLimits = () => {
    const maxPrice = Number(price);
    if (maxPrice <= 0) {
      notifyError('角色例外价格必须大于 0');
      return;
    }
    const trimmedPrice = replacePrice.trim();
    const parsedPrice =
      trimmedPrice === '' ? null : Number(trimmedPrice);
    if (
      parsedPrice != null &&
      (!Number.isFinite(parsedPrice) || parsedPrice < 0)
    ) {
      notifyError('重挂单价必须是不小于 0 的数字');
      return;
    }
    const trimmedShares = shares.trim();
    const replaceShares =
      trimmedShares === ''
        ? null
        : Math.floor(Number(trimmedShares));
    if (
      replaceShares != null &&
      (!Number.isFinite(replaceShares) || replaceShares < 0)
    ) {
      notifyError('重挂固定股数必须是不小于 0 的数字');
      return;
    }
    setCharacterOverride(characterId, {
      skip: false,
      maxPrice,
      replacePrice: parsedPrice,
      replaceShares,
    });
    toast.success('角色例外已保存');
  };

  return (
    <div className="rounded-lg border p-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">
            {decodeHTMLEntities(characterName)}
          </div>
          <div className="text-xs text-muted-foreground">
            角色 #{characterId}
          </div>
        </div>
        <Select value={mode} onValueChange={onModeChange}>
          <SelectTrigger size="sm" className="w-full sm:w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="z-100">
            <SelectItem value="inherit">
              使用全局配置
            </SelectItem>
            <SelectItem value="custom">自定义例外</SelectItem>
            <SelectItem value="skip">跳过此角色</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {mode === 'custom' && (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
          <div className="space-y-1">
            <Label className="text-xs">最高单价</Label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">
              重挂单价（0=原单价）
            </Label>
            <Input
              type="number"
              min="0"
              step="0.01"
              placeholder="留空则继承全局"
              value={replacePrice}
              onChange={(event) =>
                setReplacePrice(event.target.value)
              }
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">重挂固定股数</Label>
            <Input
              type="number"
              min="0"
              step="1"
              placeholder="留空则继承全局"
              value={shares}
              onChange={(event) =>
                setShares(event.target.value)
              }
            />
          </div>
          <Button
            type="button"
            size="sm"
            className="self-end"
            onClick={saveCustomLimits}
          >
            保存
          </Button>
        </div>
      )}
    </div>
  );
}

/** 嵌入买入挂单统计的自动补单面板。 */
export function AutoReplenishContent({
  orders = [],
  scanTime = null,
}: {
  orders?: OrderSnapshotItem[];
  scanTime?: string | null;
} = {}) {
  const userId = useAutoReplenishStore((state) => state.userId);
  const phase = useAutoReplenishStore((state) => state.phase);
  const initialized = useAutoReplenishStore(
    (state) => state.initialized,
  );
  const baselineComplete = useAutoReplenishStore(
    (state) => state.baselineComplete,
  );
  const globalMaxPrice = useAutoReplenishStore(
    (state) => state.globalMaxPrice,
  );
  const globalReplacePrice = useAutoReplenishStore(
    (state) => state.replacePrice,
  );
  const globalReplaceShares = useAutoReplenishStore(
    (state) => state.replaceShares,
  );
  const trackedOrders = useAutoReplenishStore(
    (state) => state.trackedOrders,
  );
  const characterOverrides = useAutoReplenishStore(
    (state) => state.characterOverrides,
  );
  const clearCharacterOverride = useAutoReplenishStore(
    (state) => state.clearCharacterOverride,
  );
  /** 已剔除（skip）的角色 ID 列表 */
  const excludedCharacters = useMemo(
    () =>
      Object.entries(characterOverrides)
        .filter(([, value]) => value.skip)
        .map(([key]) => Number(key))
        .sort((a, b) => a - b),
    [characterOverrides],
  );
  const pausedCharacters = useAutoReplenishStore(
    (state) => state.pausedCharacters,
  );
  const lastCheckAt = useAutoReplenishStore(
    (state) => state.lastCheckAt,
  );
  const lastCheckMessage = useAutoReplenishStore(
    (state) => state.lastCheckMessage,
  );
  const progress = useAutoReplenishStore(
    (state) => state.progress,
  );
  const initializeAndCheck = useAutoReplenishStore(
    (state) => state.initializeAndCheck,
  );
  const updateGlobalLimits = useAutoReplenishStore(
    (state) => state.updateGlobalLimits,
  );
  const resumeCharacter = useAutoReplenishStore(
    (state) => state.resumeCharacter,
  );
  const [maxPrice, setMaxPrice] = useState(0);
  const [replacePrice, setReplacePrice] = useState(0);
  const [replaceShares, setReplaceShares] = useState(0);
  const [characterSearch, setCharacterSearch] = useState('');
  const deferredCharacterSearch =
    useDeferredValue(characterSearch);

  useEffect(() => {
    setMaxPrice(globalMaxPrice);
    setReplacePrice(globalReplacePrice);
    setReplaceShares(globalReplaceShares);
  }, [globalMaxPrice, globalReplacePrice, globalReplaceShares]);

  const characterRows = useMemo(() => {
    const query = deferredCharacterSearch
      .trim()
      .toLocaleLowerCase();
    if (!query) return [];

    const records = new Map<number, string>();
    [
      ...trackedOrders,
      ...orders,
    ].forEach((item) => {
      records.set(item.characterId, item.characterName);
    });
    Object.keys(characterOverrides).forEach((key) => {
      const characterId = Number(key);
      if (!records.has(characterId))
        records.set(characterId, `#${characterId}`);
    });
    return Array.from(records.entries())
      .map(([characterId, characterName]) => ({
        characterId,
        characterName,
      }))
      .filter(
        (item) =>
          String(item.characterId).includes(query) ||
          decodeHTMLEntities(item.characterName)
            .toLocaleLowerCase()
            .includes(query),
      )
      .sort((a, b) => a.characterId - b.characterId)
      .slice(0, 20);
  }, [
    characterOverrides,
    deferredCharacterSearch,
    orders,
    trackedOrders,
  ]);

  const progressValue = progress
    ? progress.total > 0
      ? Math.round((progress.current / progress.total) * 100)
      : 0
    : 0;

  const handleInitialize = async () => {
    if (maxPrice <= 0 || replaceShares <= 0) {
      notifyError('请填写大于 0 的最高单价和重挂固定股数');
      return;
    }
    try {
      await initializeAndCheck(maxPrice, replacePrice, replaceShares, orders, scanTime);
      toast.success('已建立初始基线，本次未下单');
    } catch (error) {
      notifyError(error instanceof Error ? error.message : '建立基线失败');
    }
  };

  const handleSaveGlobal = () => {
    if (maxPrice <= 0) {
      notifyError('最高单价必须大于 0');
      return;
    }
    updateGlobalLimits(
      maxPrice,
      Number(replacePrice),
      Number(replaceShares),
    );
    toast.success('全局配置已更新');
  };

  return (
    <div className="flex min-h-0 flex-col gap-3">
      {!userId ? (
        <div className="rounded-lg border p-6 text-center text-sm text-muted-foreground">
          请先登录小圣杯。
        </div>
      ) : !initialized ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-amber-300/60 bg-amber-50/60 p-3 text-xs text-amber-800 dark:bg-amber-950/20 dark:text-amber-300">
            先点击「重新统计」，再建立基线。后续补单前会核对实时委托，同一角色同一价格每轮最多补一张。
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>全局最高单价</Label>
              <InputNumber
                value={maxPrice}
                minValue={0}
                onChange={(value) =>
                  setMaxPrice(Number(value) || 0)
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>重挂单价（0=原单价）</Label>
              <InputNumber
                value={replacePrice}
                minValue={0}
                onChange={(value) =>
                  setReplacePrice(Number(value) || 0)
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>重挂固定股数</Label>
              <InputNumber
                value={replaceShares}
                minValue={0}
                onChange={(value) =>
                  setReplaceShares(
                    Math.floor(Number(value)) || 0,
                  )
                }
              />
            </div>
          </div>
          <Button
            className="w-full"
            disabled={phase === 'checking'}
            onClick={handleInitialize}
          >
            {phase === 'checking' ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <ShieldCheck />
            )}
            建立基线并保持暂停
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <section className="space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <span className="h-3.5 w-0.5 rounded-full bg-amber-500/70" />
              补单状态
            </h3>
            <div className="flex flex-col gap-3">
              <div className="rounded-xl border bg-muted/20 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex size-10 items-center justify-center rounded-full',
                        phase === 'checking'
                          ? 'bg-sky-500/10 text-sky-600'
                          : 'bg-amber-500/10 text-amber-600',
                      )}
                    >
                      {phase === 'checking' ? (
                        <LoaderCircle className="size-5 animate-spin" />
                      ) : (
                        <Pause className="size-5" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium">
                        {phase === 'checking'
                          ? '检查中'
                          : '暂停中'}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {lastCheckMessage || '等待对比挂单明细'}
                      </div>
                    </div>
                  </div>
                </div>

                {phase === 'checking' && progress && (
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>{progress.label}</span>
                      <span>
                        {progress.current}/{progress.total}
                      </span>
                    </div>
                    <Progress value={progressValue} />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">
                    已建立基线
                  </div>
                  <div className="mt-1 text-lg font-semibold">
                    {baselineComplete ? '是' : '否'}
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">
                    跟踪订单
                  </div>
                  <div className="mt-1 text-lg font-semibold">
                    {trackedOrders.length}
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">
                    本轮进度
                  </div>
                  <div className="mt-1 text-lg font-semibold">
                    {progress ? `${progress.current}/${progress.total}` : '—'}
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">
                    上次检查
                  </div>
                  <div className="mt-1 text-sm font-semibold">
                    {lastCheckAt
                      ? formatDateTime(
                          lastCheckAt,
                          'simple',
                          true,
                        )
                      : '未检查'}
                  </div>
                </div>
              </div>

              {Object.keys(pausedCharacters).length > 0 && (
                <div className="rounded-lg border border-red-300/50 p-3">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-red-600">
                    <CircleAlert className="size-4" />
                    已暂停的角色
                  </div>
                  <div className="space-y-2">
                    {Object.entries(pausedCharacters).map(
                      ([characterId, info]) => (
                        <div
                          key={characterId}
                          className="flex items-center justify-between gap-3 rounded-md bg-red-500/5 p-2"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-sm">
                              角色 #{characterId}
                            </div>
                            <div className="truncate text-xs text-muted-foreground">
                              {info.reason}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              resumeCharacter(
                                Number(characterId),
                              )
                            }
                          >
                            <RotateCcw />
                            恢复
                          </Button>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
          <section className="space-y-2 border-t border-border/50 pt-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <span className="h-3.5 w-0.5 rounded-full bg-sky-500/70" />
              限额配置
            </h3>
            <div className="flex flex-col gap-4">
              <div className="rounded-xl border p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Settings2 className="size-4" />
                  全局配置
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
                  <div className="space-y-1">
                    <Label className="text-xs">最高单价</Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={maxPrice || ''}
                      onChange={(event) =>
                        setMaxPrice(
                          Number(event.target.value) || 0,
                        )
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">
                      重挂单价（0=原单价）
                    </Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0 则沿用原挂单价"
                      value={replacePrice || ''}
                      onChange={(event) =>
                        setReplacePrice(
                          Number(event.target.value) || 0,
                        )
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">
                      重挂固定股数
                    </Label>
                    <Input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="留空则暂停自动补单"
                      value={replaceShares || ''}
                      onChange={(event) =>
                        setReplaceShares(
                          Math.floor(
                            Number(event.target.value),
                          ) || 0,
                        )
                      }
                    />
                  </div>
                  <Button
                    className="self-end"
                    onClick={handleSaveGlobal}
                  >
                    保存
                  </Button>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  「最高单价」为护栏：超过它的挂单会被跳过。「重挂单价」可自定义重挂挂出的价格，填
                  0
                  则沿用原挂单价格。「重挂固定股数」为每次重挂的目标股数，填
                  0 时自动补单整体暂停，不撤单也不补单。
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">
                    角色例外
                  </div>
                  <div className="text-xs text-muted-foreground">
                    按名称或 ID 搜索
                  </div>
                </div>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={characterSearch}
                    onChange={(event) =>
                      setCharacterSearch(event.target.value)
                    }
                    placeholder="输入角色名称或 ID"
                    className="pl-8"
                  />
                </div>
                {!deferredCharacterSearch.trim() ? (
                  <div className="rounded-lg border p-5 text-center text-sm text-muted-foreground">
                    输入角色名称或 ID 后显示匹配的角色，最多显示
                    20 条。
                  </div>
                ) : characterRows.length === 0 ? (
                  <div className="rounded-lg border p-5 text-center text-sm text-muted-foreground">
                    未找到匹配的已跟踪角色。
                  </div>
                ) : (
                  <>
                    <div className="text-xs text-muted-foreground">
                      显示 {characterRows.length} 条匹配结果
                    </div>
                    {characterRows.map((row) => (
                      <CharacterLimitRow
                        key={row.characterId}
                        characterId={row.characterId}
                        characterName={row.characterName}
                        globalMaxPrice={globalMaxPrice}
                        globalReplacePrice={globalReplacePrice}
                        globalReplaceShares={
                          globalReplaceShares
                        }
                      />
                    ))}
                  </>
                )}
                {/* 已剔除的角色：点一下恢复自动补单 */}
                {excludedCharacters.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <div className="text-xs text-muted-foreground">
                      已剔除（{excludedCharacters.length}
                      ），点击恢复自动补单
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {excludedCharacters.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => clearCharacterOverride(id)}
                          title="点击恢复自动补单"
                          className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs hover:bg-muted"
                        >
                          #{id}
                          <RotateCcw className="size-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
          <ReplenishHistory />
        </div>
      )}
    </div>
  );
}
