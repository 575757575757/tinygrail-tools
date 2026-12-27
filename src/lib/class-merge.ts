/**
 * 轻量 className 合并，替代 tailwind-merge。
 *
 * 只处理「同一 CSS 属性族」的冲突：后面的类覆盖前面的。
 * 相比 tailwind-merge（21 KB）省去绝大部分体积，
 * 覆盖范围是工具集实际用到的类名，不追求全量 Tailwind 支持。
 */

/** 前缀 → 属性族。同族视为冲突，后者胜。 */
const FAMILY_BY_PREFIX: Record<string, string> = {
  // 文字颜色 / 背景 / 边框颜色
  'text-': 'text-color',
  'bg-': 'bg',
  'border-': 'border',
  'ring-': 'ring',
  'fill-': 'fill',
  'stroke-': 'stroke',
  // 间距
  'p-': 'p',
  'px-': 'px',
  'py-': 'py',
  'pt-': 'pt',
  'pr-': 'pr',
  'pb-': 'pb',
  'pl-': 'pl',
  'm-': 'm',
  'mx-': 'mx',
  'my-': 'my',
  'mt-': 'mt',
  'mr-': 'mr',
  'mb-': 'mb',
  'ml-': 'ml',
  'gap-x-': 'gap-x',
  'gap-y-': 'gap-y',
  'gap-': 'gap',
  // 尺寸
  'w-': 'w',
  'min-w-': 'min-w',
  'max-w-': 'max-w',
  'h-': 'h',
  'min-h-': 'min-h',
  'max-h-': 'max-h',
  'size-': 'size',
  // 排版
  'font-': 'font',
  'leading-': 'leading',
  'tracking-': 'tracking',
  'whitespace-': 'whitespace',
  'break-': 'break',
  'truncate': 'truncate',
  // 圆角
  'rounded-': 'rounded',
  // 定位
  'inset-': 'inset',
  'top-': 'top',
  'right-': 'right',
  'bottom-': 'bottom',
  'left-': 'left',
  'z-': 'z',
  // 透明度 / 阴影
  'opacity-': 'opacity',
  'shadow-': 'shadow',
  // flex / grid
  'flex-': 'flex',
  'grid-cols-': 'grid-cols',
  'col-span-': 'col-span',
  'items-': 'items',
  'justify-': 'justify',
  'self-': 'self',
  'place-': 'place',
  // 溢出
  'overflow-x-': 'overflow-x',
  'overflow-y-': 'overflow-y',
  'overflow-': 'overflow',
  // 显示
  'block': 'display',
  'inline': 'display',
  'flex': 'display',
  'grid': 'display',
  'hidden': 'display',
  'inline-block': 'display',
  'inline-flex': 'display',
  'contents': 'display',
  // 过渡 / 动画
  'transition': 'transition',
  'duration-': 'duration',
  'ease-': 'ease',
  'animate-': 'animate',
};

/** 完整类名（不带前缀）→ 属性族 */
const FAMILY_EXACT: Record<string, string> = {
  block: 'display',
  'inline-block': 'display',
  inline: 'display',
  flex: 'display',
  'inline-flex': 'display',
  grid: 'display',
  'inline-grid': 'display',
  hidden: 'display',
  contents: 'display',
  'list-item': 'display',
  truncate: 'truncate',
  'text-ellipsis': 'text-overflow',
  'text-clip': 'text-overflow',
  rounded: 'rounded',
  shadow: 'shadow',
  transition: 'transition',
  static: 'position',
  fixed: 'position',
  absolute: 'position',
  relative: 'position',
  sticky: 'position',
  visible: 'visibility',
  invisible: 'visibility',
  uppercase: 'text-transform',
  lowercase: 'text-transform',
  capitalize: 'text-transform',
  'normal-case': 'text-transform',
  italic: 'font-style',
  'not-italic': 'font-style',
  underline: 'text-decoration',
  'line-through': 'text-decoration',
  'no-underline': 'text-decoration',
  'sr-only': 'sr-only',
  'not-sr-only': 'sr-only',
};

/** text- 前缀里属于字号的类（避免和颜色混淆） */
const FONT_SIZE_SCALE = new Set([
  'xs',
  'sm',
  'base',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
  '8xl',
  '9xl',
]);

/**
 * 解析一个类名所属的属性族。
 * 返回 null 表示"无冲突组"，原样保留。
 */
function familyOf(rawToken: string): string | null {
  // 剥离变体前缀（hover:、sm:、data-[state=open]: 等），
  // 变体不同不算冲突，所以连同前缀一起作为 key。
  const variantEnd = rawToken.lastIndexOf(':');
  const variant = variantEnd === -1 ? '' : rawToken.slice(0, variantEnd + 1);
  const token = variantEnd === -1 ? rawToken : rawToken.slice(variantEnd + 1);

  // 任意值（如 h-[168px]、grid-cols-[1fr_5.5rem]）按前缀归族
  const exact = FAMILY_EXACT[token];
  if (exact) return variant + exact;

  // 方向、换行、尺寸与颜色独立生效，不能互相覆盖。
  if (/^flex-(row|col)(-reverse)?$/.test(token)) return variant + 'flex-direction';
  if (/^flex-(wrap|wrap-reverse|nowrap)$/.test(token)) return variant + 'flex-wrap';
  if (/^text-(left|right|center|start|end|justify)$/.test(token)) return variant + 'text-align';
  if (/^border-(dashed|solid|dotted|none)$/.test(token)) return variant + 'border-style';
  if (/^border(-[trblxy])?(-[0-9]+)?$/.test(token)) return variant + token.replace(/-[0-9]+$/, '') + '-width';
  if (/^ring-(\d+|\[\d.*px\])$/.test(token)) return variant + 'ring-width';

  // text- 需区分字号与颜色
  if (token.startsWith('text-')) {
    const rest = token.slice(5);
    const base = rest.split('/')[0];
    if (FONT_SIZE_SCALE.has(base) || rest.startsWith('[')) {
      return variant + 'font-size';
    }
    return variant + 'text-color';
  }

  // 负值：-mt-2 / -top-4
  const body = token.startsWith('-') ? token.slice(1) : token;

  for (const prefix in FAMILY_BY_PREFIX) {
    if (prefix.length < 2 || prefix.endsWith('-')) {
      if (body.startsWith(prefix)) return variant + FAMILY_BY_PREFIX[prefix];
    }
  }

  return null;
}

/**
 * 合并 className：同族后者覆盖前者。
 * 传入的 inputs 顺序即优先级，最后出现的胜出。
 */
export function mergeClassNames(
  ...inputs: (string | false | null | undefined)[]
): string {
  const tokens: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    for (const part of input.split(/\s+/)) {
      if (part) tokens.push(part);
    }
  }

  // 记录每个族最后一次出现的下标
  const lastIndex = new Map<string, number>();
  tokens.forEach((token, index) => {
    const family = familyOf(token);
    if (family !== null) lastIndex.set(family, index);
  });

  const result: string[] = [];
  tokens.forEach((token, index) => {
    const family = familyOf(token);
    if (family === null || lastIndex.get(family) === index) {
      result.push(token);
    }
  });

  return result.join(' ');
}
