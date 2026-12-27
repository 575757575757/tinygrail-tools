import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';
import { APP_VERSION } from './src/config';

/**
 * 工具集构建配置（唯一构建入口）。
 *
 * 仅打包独立工具，不加载原主脚本。
 */
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    monkey({
      entry: 'src/tools/main.tsx',
      userscript: {
        name: 'Tinygrail Magic 工具集',
        description:
          '买入挂单金额与自动补单 / 竞拍查询 / 建塔补充 / 虚空道标 / 星光碎片',
        version: APP_VERSION,
        // 作者与命名空间留空，不带任何来源信息
        author: '',
        namespace: '',
        icon: 'https://tinygrail.com/favicon.ico',
        // 只在 tinygrail.com 运行，不再注入 bangumi/bgm.tv
        match: ['*://tinygrail.com/*', '*://www.tinygrail.com/*'],
        exclude: ['*://tinygrail.com/api/*', '*://www.tinygrail.com/api/*'],
      },
      build: {
        fileName: 'tinygrail-tools-v3.user.js',
        metaFileName: 'tinygrail-tools-v3.meta.js',
        outDir: 'dist-tools-v3',
      },
    }),
  ],
  build: {
    minify: true,
    outDir: 'dist-tools-v3',
  },
  // 产物里去掉调试输出，减小体积
  esbuild: {
    drop: ['console', 'debugger'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // 用 Preact 替代 React（省约 139 KB），compat 层提供 React 18 API
      react: 'preact/compat',
      'react-dom': 'preact/compat',
      'react-dom/client': 'preact/compat/client',
      'react/jsx-runtime': 'preact/jsx-runtime',
    },
  },
});
