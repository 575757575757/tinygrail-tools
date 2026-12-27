import fs from 'node:fs';
import path from 'node:path';

/**
 * 构建后处理：把超长的 CSS 行与 JS 行按安全边界拆成多行。
 *
 * 产物默认只有 21 行，其中第 15 行是整段 Tailwind CSS（约 97 KB）、
 * 第 20 行是全部压缩 JS（约 139 KB），在编辑器里无法阅读。
 *
 * 做法：
 * - CSS：按 `}` 规则边界换行。已验证引号内不含 `}`，不会破坏字符串。
 * - JS：交给 esbuild 以 minifyWhitespace: false 重新打印，
 *   保留标识符与语法压缩，只恢复换行与缩进，语义不变。
 *
 * 用法：node scripts/unwrap-output.mjs <产物路径>
 */

const target = process.argv[2];
if (!target) {
  console.error('用法: node scripts/unwrap-output.mjs <产物路径>');
  process.exit(1);
}

const file = path.resolve(target);
let source = fs.readFileSync(file, 'utf-8');
const before = source.length;

/* ---------- 1. CSS：按规则边界换行 ---------- */

const tick = String.fromCharCode(96); // 反引号
const cssStart = source.indexOf(tick);
const cssEnd = source.indexOf(tick, cssStart + 1);

if (cssStart !== -1 && cssEnd !== -1) {
  const css = source.slice(cssStart + 1, cssEnd);

  // 每条规则一行：} 之后换行，但不在引号内换行
  let out = '';
  let inQuote = false;
  let quoteChar = '';
  for (const ch of css) {
    out += ch;
    if (inQuote) {
      if (ch === quoteChar) inQuote = false;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inQuote = true;
      quoteChar = ch;
      continue;
    }
    if (ch === '}') out += '\n';
  }

  source = source.slice(0, cssStart + 1) + out + source.slice(cssEnd);
  console.log(`CSS 拆行: ${css.split('\n').length} → ${out.split('\n').length} 行`);
} else {
  console.warn('未找到 CSS 模板字符串，跳过 CSS 拆行');
}

/* ---------- 2. JS：esbuild 重新打印，保留压缩但恢复换行 ---------- */

const esbuild = await import('esbuild');

// 取出 IIFE 主体（// ==/UserScript== 之后到结尾）
const bodyStart = source.indexOf('(function () {');
if (bodyStart === -1) {
  console.warn('未找到 IIFE 入口，跳过 JS 拆行');
} else {
  const head = source.slice(0, bodyStart);
  const body = source.slice(bodyStart);

  const result = await esbuild.transform(body, {
    minifyWhitespace: false, // 恢复换行缩进
    minifyIdentifiers: true, // 保持短变量名
    minifySyntax: true, // 保持语法压缩
    target: 'es2020',
    charset: 'utf8',
  });

  source = head + result.code;
  console.log(
    `JS 拆行: ${body.split('\n').length} → ${result.code.split('\n').length} 行`,
  );
}

fs.writeFileSync(file, source, 'utf-8');

const after = source.length;
const lines = source.split('\n').length;
const longest = source
  .split('\n')
  .reduce((max, line) => Math.max(max, line.length), 0);

console.log(
  `完成: ${(before / 1024).toFixed(1)} KB → ${(after / 1024).toFixed(1)} KB，` +
    `共 ${lines} 行，最长行 ${longest} 字符`,
);
