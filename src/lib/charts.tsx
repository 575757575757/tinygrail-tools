import type {
  CSSProperties,
  MouseEvent as ReactMouseEvent,
  RefObject,
} from 'react';
import { useEffect, useRef, useState } from 'react';

/** 饼图分段 */
export interface PieSlice {
  label: string;
  value: number;
  color: string;
}

interface TooltipState {
  x: number;
  y: number;
  lines: string[];
}

/** 悬停提示浮层（跟随鼠标/数据点） */
function ChartTooltip({
  state,
}: {
  state: TooltipState | null;
}) {
  if (!state) return null;
  // 靠近顶部时向下翻转，避免提示被滚动容器裁掉
  const flip = state.y < 44;
  return (
    <div
      className={`pointer-events-none absolute z-50 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-[11px] leading-snug text-popover-foreground shadow-md ${
        flip ? '' : '-translate-y-full'
      }`}
      style={{
        left: state.x,
        top: flip ? state.y + 14 : state.y - 6,
      }}
    >
      {state.lines.map((line, index) => (
        <div
          key={index}
          className={
            index === 0
              ? 'font-medium'
              : 'text-muted-foreground'
          }
        >
          {line}
        </div>
      ))}
    </div>
  );
}

/** 观测容器宽度，按 1:1 像素绘制，避免 viewBox 拉伸导致文字与圆点变形 */
function useContainerWidth(
  ref: RefObject<HTMLDivElement | null>,
) {
  const [width, setWidth] = useState(320);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const next = element.clientWidth;
      if (next > 0) setWidth(next);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

const defaultNumber = (value: number) =>
  Number.isInteger(value)
    ? value.toLocaleString()
    : value.toFixed(2);

/**
 * 轻量 SVG 环形饼图（不引入图表依赖）。
 * 悬停扇区或图例时显示具体数量与占比。
 */
export function DonutChart({
  slices,
  size = 132,
  thickness = 18,
  centerLabel,
  centerValue,
  formatValue,
  unit = '',
  selectedIndex = null,
  onSelect,
}: {
  slices: PieSlice[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  formatValue?: (value: number) => string;
  unit?: string;
  /** 当前选中的扇区下标，传 null 表示无选中 */
  selectedIndex?: number | null;
  /** 点击图例时回调，index 为 null 表示取消选中 */
  onSelect?: (index: number | null) => void;
}) {
  const total = slices.reduce(
    (sum, slice) => sum + slice.value,
    0,
  );
  const radius = (size - thickness - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const [active, setActive] = useState<number | null>(null);
  const focus = active ?? selectedIndex;
  const highlighted = focus === null ? undefined : slices[focus];
  const percent = (value: number) => total ? `${(100 * value / total).toFixed(1)}%` : '0%';
  const select = (index: number) => onSelect?.(selectedIndex === index ? null : index);
  let offset = 0;

  return (
    <div className="tg-distribution" onMouseLeave={() => setActive(null)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          {total > 0 && slices.map((slice, index) => {
            const length = slice.value / total * circumference;
            const gap = slices.length > 1 ? Math.min(2.5, length * 0.18) : 0;
            const start = offset;
            offset += length;
            return (
              <circle key={slice.label} cx={size / 2} cy={size / 2}
                r={radius} fill="none" stroke={slice.color}
                strokeWidth={focus === index ? thickness + 5 : thickness}
                strokeDasharray={`${length - gap} ${circumference - length + gap}`}
                strokeDashoffset={-start} opacity={focus === null || focus === index ? 1 : 0.35}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}
                onClick={() => select(index)} />
            );
          })}
        </svg>
        <div className="tg-ring-caption">
          <strong>{highlighted ? highlighted.label : centerValue}</strong>
          <span>{highlighted ? percent(highlighted.value) : centerLabel}</span>
        </div>
      </div>
      <div className="tg-legend">
        {slices.map((slice, index) => (
          <button key={slice.label} type="button" aria-pressed={selectedIndex === index}
            title={`${slice.label} · ${slice.value} ${unit} · ${percent(slice.value)}`}
            onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(index)} onBlur={() => setActive(null)}
            onClick={() => select(index)}>
            <i style={{ background: slice.color }} />
            <span>{slice.label}</span>
            <strong>{formatValue ? formatValue(slice.value) : defaultNumber(slice.value)}</strong>
            <span>{percent(slice.value)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export const levelName = (level: number) => level === 0 ? 'ST3' : `Lv.${level}`;

// 仅在图表和筛选中分档，保留明细、历史和补单基准中的实际等级。
const LAST_LEVEL = 12;
export const levelGroup = (level?: number) =>
  level === undefined ? undefined : Math.min(level, LAST_LEVEL);
export const groupName = (level: number) => level >= LAST_LEVEL ? 'Lv.12+' : levelName(level);

export function groupLevels(levels: { level: number; count: number }[]) {
  const counts = new Map<number, number>();
  for (const item of levels) {
    const group = levelGroup(item?.level);
    if (group === undefined || !Number.isInteger(group) || group < 0 || !(item.count > 0)) continue;
    counts.set(group, (counts.get(group) ?? 0) + item.count);
  }
  return Array.from(counts, ([level, count]) => ({ level, count })).sort((a, b) => b.level - a.level);
}

// 与 tinygrail.com 的等级徽标保持一致，Lv.10 及以上共用金色。
export const levelColor = (level: number) => [
  '#d2d2d2', '#45d216', '#70bbff', '#ffdc51', '#ff9800',
  '#d965ff', '#ff5555', '#e9ea54', '#4293e4', '#ffb851',
][level] ?? (level >= 10 ? '#ffc107' : '#d2d2d2');

export function LevelBadge({ level }: { level?: number }) {
  return level === undefined
    ? <small className="tg-level tg-level-unknown" title="尚未读取等级">—</small>
    : <small className="tg-level" style={{ backgroundColor: levelColor(level) }}>{levelName(level)}</small>;
}

/** 取「好看」的刻度步长（1/2/2.5/5/10 × 10^n） */
const niceStep = (rough: number) => {
  if (!Number.isFinite(rough) || rough <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const normalized = rough / magnitude;
  const nice =
    normalized <= 1
      ? 1
      : normalized <= 2
        ? 2
        : normalized <= 2.5
          ? 2.5
          : normalized <= 5
            ? 5
            : 10;
  return nice * magnitude;
};

/** 生成整齐的刻度区间（固定步长、边界取整） */
const niceScale = (
  minValue: number,
  maxValue: number,
  tickCount = 5,
) => {
  let lowerValue = minValue;
  let upperValue = maxValue;
  if (
    !Number.isFinite(lowerValue) ||
    !Number.isFinite(upperValue)
  ) {
    lowerValue = 0;
    upperValue = 1;
  }
  if (upperValue <= lowerValue) upperValue = lowerValue + 1;
  const step = niceStep(
    (upperValue - lowerValue) / Math.max(1, tickCount - 1),
  );
  const lower = Math.floor(lowerValue / step) * step;
  const upper = Math.ceil(upperValue / step) * step;
  const ticks: number[] = [];
  for (
    let index = 0;
    lower + step * index <= upper + step * 1e-6;
    index++
  ) {
    const value = lower + step * index;
    ticks.push(Math.round(value * 1e6) / 1e6);
  }
  return { lower, upper, step, ticks };
};

/** 右轴用整股刻度，最低值下方留一格，最高值上方留两格。
 * 正常区间柱高约占六成。真实数据包含零时仍完整展示零值。 */
export function shareScale(values: number[]) {
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 0;
  const span = Math.max(max - min, max * 0.002, 1);
  const step = Math.max(1, Math.ceil(niceStep(span / 2)));
  // 跨度大时保留正基线，主刻度仍对齐整倍数，避免出现 2001、4001。
  const fallback = min > 1 ? Math.max(1, Math.floor(niceStep(min / 4))) : 0;
  const lower = Math.max(fallback, (Math.floor(min / step) - 1) * step);
  const upper = (Math.ceil(max / step) + 2) * step;
  const ticks = [lower];
  for (let tick = Math.ceil((lower + step / 2) / step) * step; tick <= upper; tick += step) {
    ticks.push(tick);
  }
  return { lower, upper, ticks };
}

/**
 * 折线 + 柱状组合图（双纵轴）。
 *
 * 左轴为折线量（如挂单金额，自动贴合数据区间，不从 0 起，便于看出波动），
 * 右轴为总股数，按历史范围缩放。
 */
export function ComboChart({
  values,
  barValues,
  comparison,
  labels,
  height = 190,
  lineColor = '#f59e0b',
  barColor = '#3b82f6',
  lineLabel = '折线',
  barLabel = '柱状',
  formatValue,
  barFormatValue,
  formatTick,
  barFormatTick,
  emptyText = '暂无走势数据',
}: {
  values: number[];
  barValues: number[];
  comparison?: { values: (number | undefined)[]; color: string; label: string };
  labels?: string[];
  height?: number;
  lineColor?: string;
  barColor?: string;
  lineLabel?: string;
  barLabel?: string;
  formatValue?: (value: number) => string;
  barFormatValue?: (value: number) => string;
  formatTick?: (value: number) => string;
  barFormatTick?: (value: number) => string;
  emptyText?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const width = useContainerWidth(containerRef);
  const [active, setActive] = useState<number | null>(null);

  const padding = { left: 62, right: 58, top: 12, bottom: 18 };
  const plotWidth = Math.max(
    10,
    width - padding.left - padding.right,
  );
  const plotHeight = Math.max(
    10,
    height - padding.top - padding.bottom,
  );
  const baseline = padding.top + plotHeight;

  if (values.length === 0) {
    return (
      <div
        ref={containerRef}
        className="flex items-center justify-center text-xs text-muted-foreground"
        style={{ height }}
      >
        {emptyText}
      </div>
    );
  }

  // 左轴：贴合数据区间再留 30% 余量，避免从 0 起导致折线近乎水平
  const known = comparison?.values.filter((v): v is number => v !== undefined && Number.isFinite(v)) ?? [];
  const rawMin = Math.min(...values, ...known);
  const rawMax = Math.max(...values, ...known);
  const spanPad = Math.max(
    (rawMax - rawMin) * 0.3,
    Math.abs(rawMax) * 0.01,
    1,
  );
  const lineScale = niceScale(
    Math.max(0, rawMin - spanPad),
    rawMax + spanPad,
    5,
  );
  const barScale = shareScale(barValues);
  const barRange = barScale.upper - barScale.lower;

  const total = values.length;
  const slot = plotWidth / Math.max(1, total);
  const barWidth = Math.max(1.5, Math.min(20, slot * 0.5));

  const pointX = (index: number) =>
    padding.left +
    (total === 1
      ? plotWidth / 2
      : (index / (total - 1)) * plotWidth);
  const lineY = (value: number) =>
    padding.top +
    plotHeight -
    ((value - lineScale.lower) /
      (lineScale.upper - lineScale.lower)) *
      plotHeight;
  const barY = (value: number) =>
    baseline - ((value - barScale.lower) / barRange) * plotHeight;

  const points = values.map((value, index) => ({
    x: pointX(index),
    y: lineY(value),
    value,
  }));
  // 旧版未保存个人花费，缺失的周留空，不跨缺口连线。
  const second = comparison?.values.map((value, index) => value === undefined
    ? null : { x: pointX(index), y: lineY(value) }) ?? [];
  const secondPath = second.map((point, i) => point
    ? `${second[i - 1] ? 'L' : 'M'} ${point.x} ${point.y}` : '').join(' ');
  const linePath = points
    .map(
      (point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
    )
    .join(' ');
  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x} ${baseline} L ${
          points[0].x
        } ${baseline} Z`
      : '';
  const labelStyle: CSSProperties = { fontSize: 9 };
  const tickFormatter =
    formatTick ??
    formatValue ??
    ((value: number) => defaultNumber(value));
  const barTickFormatter =
    barFormatTick ??
    barFormatValue ??
    ((value: number) => defaultNumber(value));

  const bars = barValues.slice(0, total).map((value, index) => {
    const centerX = pointX(index);
    const heightValue = Math.max(
      value > 0 ? 1.5 : 0,
      baseline - barY(value),
    );
    return {
      key: index,
      x: centerX - barWidth / 2,
      y: baseline - heightValue,
      width: barWidth,
      height: heightValue,
      centerX,
      value,
    };
  });

  const handleMove = (
    event: ReactMouseEvent<SVGSVGElement>,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    let nearest = 0;
    let best = Number.POSITIVE_INFINITY;
    points.forEach((point, index) => {
      const distance = Math.abs(point.x - x);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    // 只有吸附到不同的数据点才更新，避免鼠标在同一区间移动时反复重渲染
    setActive((current) =>
      current === nearest ? current : nearest,
    );
  };

  const activePoint =
    active !== null ? points[active] : undefined;
  const activeIndex = active ?? -1;
  const activeBarValue = barValues[activeIndex] ?? 0;
  const other = comparison?.values[activeIndex];

  return (
    <div ref={containerRef} className="relative w-full">
      <svg
        width={width}
        height={height}
        style={{ display: 'block' }}
        onMouseMove={handleMove}
        onMouseLeave={() => setActive(null)}
      >
        {/* 左轴网格与刻度（金额） */}
        {lineScale.ticks.map((tick, index) => {
          const y = lineY(tick);
          return (
            <g key={`line-tick-${index}`}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="currentColor"
                className="text-border"
                strokeWidth={1}
                strokeDasharray={
                  index === 0 ? undefined : '3 3'
                }
                opacity={0.6}
              />
              <text
                x={padding.left - 6}
                y={y + 3}
                textAnchor="end"
                fill="currentColor"
                className="text-muted-foreground"
                style={labelStyle}
              >
                {tickFormatter(tick)}
              </text>
            </g>
          );
        })}

        {/* 右轴刻度（股数） */}
        {barScale.ticks.map((tick, index) => {
          const y = barY(tick);
          return (
            <text
              key={`bar-tick-${index}`}
              x={width - padding.right + 6}
              y={y + 3}
              textAnchor="start"
              fill={barColor}
              opacity={0.85}
              style={labelStyle}
            >
              {barTickFormatter(tick)}
            </text>
          );
        })}

        {/* 柱状（总股数） */}
        {bars.map((bar) => (
          <rect
            key={`bar-${bar.key}`}
            x={bar.x}
            y={bar.y}
            width={bar.width}
            height={bar.height}
            rx={Math.min(2, bar.width / 2)}
            fill={barColor}
            opacity={
              active === null || active === bar.key ? 0.62 : 0.2
            }
            className="transition-opacity"
          />
        ))}

        {/* 折线（金额） */}
        {areaPath && (
          <path d={areaPath} fill={lineColor} opacity={0.1} />
        )}
        {points.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke={lineColor}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}

        {comparison && (
          <g fill={comparison.color}>
            <path d={secondPath} fill="none" stroke={comparison.color} strokeWidth={2} strokeDasharray="5 3" />
            {second.map((point, index) => point && (
              <circle key={index} cx={point.x} cy={point.y} r={active === index ? 4 : total > 20 ? 1.6 : 2.8} />
            ))}
          </g>
        )}
        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padding.top}
            x2={activePoint.x}
            y2={baseline}
            stroke="currentColor"
            className="text-muted-foreground"
            strokeWidth={1}
            strokeDasharray="3 3"
            opacity={0.7}
          />
        )}

        {points.map((point, index) => (
          <circle
            key={`point-${index}`}
            cx={point.x}
            cy={point.y}
            r={
              active === index
                ? 4
                : points.length > 20
                  ? 1.6
                  : 2.6
            }
            fill={lineColor}
            stroke={active === index ? 'currentColor' : 'none'}
            className={
              active === index ? 'text-foreground' : undefined
            }
            strokeWidth={active === index ? 1.5 : 0}
          />
        ))}

        {labels && labels.length > 0 && (
          <>
            <text
              x={total === 1 ? pointX(0) : padding.left}
              textAnchor={total === 1 ? 'middle' : 'start'}
              y={height - 4}
              fill="currentColor"
              className="text-muted-foreground"
              style={labelStyle}
            >
              {labels[0]}
            </text>
            {total > 1 && <text
              x={width - padding.right}
              y={height - 4}
              textAnchor="end"
              fill="currentColor"
              className="text-muted-foreground"
              style={labelStyle}
            >
              {labels[labels.length - 1]}
            </text>}
          </>
        )}
      </svg>

      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <span
            className="inline-block h-0.5 w-3 rounded-full"
            style={{ background: lineColor }}
          />
          {lineLabel}
        </span>
        {comparison && (
          <span className="flex items-center gap-1">
            <span style={{ width: 13, borderTop: `2px dashed ${comparison.color}` }} />
            {comparison.label}
          </span>
        )}
        <span className="flex items-center gap-1">
          <span
            className="inline-block size-2 rounded-sm"
            style={{ background: barColor }}
          />
          {barLabel}
        </span>
      </div>

      <ChartTooltip
        state={
          activePoint
            ? {
                x: activePoint.x,
                y: activePoint.y,
                lines: [
                  labels?.[active as number] ??
                    `#${(active as number) + 1}`,
                  `${lineLabel}：${
                    formatValue
                      ? formatValue(activePoint.value)
                      : defaultNumber(activePoint.value)
                  }`,
                  ...(comparison ? [`${comparison.label}：${other === undefined ? '—' : (formatValue ?? defaultNumber)(other)}`] : []),
                  `${barLabel}：${
                    barFormatValue
                      ? barFormatValue(activeBarValue)
                      : defaultNumber(activeBarValue)
                  }`,
                ],
              }
            : null
        }
      />
    </div>
  );
}
