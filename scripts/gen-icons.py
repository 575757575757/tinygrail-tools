import os
import re

SRC = 'node_modules/lucide-react/dist/esm/icons'
OUT = 'src/tools/icons.tsx'

# 组件名 -> lucide 文件名（kebab-case）
ICONS = {
    'ArrowDownUp': 'arrow-down-up',
    'ArrowRight': 'arrow-right',
    'Ban': 'ban',
    'Check': 'check',
    'ChevronDown': 'chevron-down',
    'ChevronUp': 'chevron-up',
    'CircleAlert': 'circle-alert',
    'Coins': 'coins',
    'ExternalLink': 'external-link',
    'Gavel': 'gavel',
    'History': 'history',
    'Layers': 'layers',
    'LoaderCircle': 'loader-circle',
    'Package': 'package',
    'Pause': 'pause',
    'Pencil': 'pencil',
    'Play': 'play',
    'RefreshCw': 'refresh-cw',
    'RotateCcw': 'rotate-ccw',
    'ScrollText': 'scroll-text',
    'Search': 'search',
    'Settings2': 'settings-2',
    'ShieldCheck': 'shield-check',
    'Sparkles': 'sparkles',
    'Square': 'square',
    'Target': 'target',
    'Users': 'users',
    'X': 'x',
}


def to_camel(attr: str) -> str:
    """SVG 属性名转 JSX 属性名"""
    if attr == 'class':
        return 'className'
    if attr.startswith('data-') or attr.startswith('aria-'):
        return attr
    parts = attr.split('-')
    return parts[0] + ''.join(p.capitalize() for p in parts[1:])


def extract(path: str):
    """从 lucide 图标文件解析 __iconNode 数组"""
    text = open(path, encoding='utf-8').read()
    m = re.search(r'const __iconNode = \[(.*?)\];', text, re.S)
    if not m:
        raise SystemExit('无法解析: ' + path)
    body = m.group(1)

    nodes = []
    # 匹配 ["tag", { ... }]
    for tag_m in re.finditer(r'\[\s*"(\w+)"\s*,\s*\{(.*?)\}\s*\]', body, re.S):
        tag = tag_m.group(1)
        attrs_raw = tag_m.group(2)
        attrs = {}
        for am in re.finditer(r'(\w[\w-]*)\s*:\s*"([^"]*)"', attrs_raw):
            attrs[am.group(1)] = am.group(2)
        nodes.append((tag, attrs))
    return nodes


def render_node(tag, attrs, indent):
    props = []
    for k, v in attrs.items():
        if k == 'key':
            continue
        props.append('%s%s="%s"' % (indent + '  ', to_camel(k), v))
    if not props:
        return '%s<%s />' % (indent, tag)
    return '%s<%s\n%s\n%s/>' % (
        indent,
        tag,
        '\n'.join(props),
        indent,
    )


lines = []
lines.append("""import type { ComponentProps, FC } from 'react';

/**
 * 手写 SVG 图标，替代 lucide-react（省 11.6 KB）。
 *
 * 路径数据取自 lucide-react v0.483.0（ISC License），
 * 只保留工具集实际用到的 %d 个图标。
 * 用法与 lucide 一致：<Coins className="size-4" />，默认 24×24。
 */

type IconProps = ComponentProps<'svg'>;

const base = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);
""" % len(ICONS))

for name, filename in ICONS.items():
    path = os.path.join(SRC, filename + '.js')
    nodes = extract(path)
    body = '\n'.join(render_node(t, a, '      ') for t, a in nodes)
    lines.append(
        """export const %s: FC<IconProps> = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
%s
  </svg>
);
"""
        % (name, body)
    )

# Search 的别名（stardust 里用了 Search as SearchIcon）
lines.append("export const SearchIcon = Search;\n")

# 去掉未使用的 base 常量
content = '\n'.join(lines)
content = re.sub(r"const base = \(.*?\);\n\n", '', content, flags=re.S)

open(OUT, 'w', encoding='utf-8').write(content)
print('生成', OUT, '共', len(ICONS), '个图标')
print('文件大小 %.1f KB' % (len(content.encode()) / 1024))
