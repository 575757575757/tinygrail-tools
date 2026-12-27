/**
 * 工具集专用 Tailwind 配置。
 *
 * 只扫描工具集实际渲染的组件，避免把整站的样式类打进产物（体积可省 40%+）。
 * 主站（App.css）仍使用 tailwind.config.ts 的全量扫描。
 */
module.exports = {
  content: [
    './src/tools/**/*.{ts,tsx}',
    './src/components/ui/**/*.{ts,tsx}',
    './src/components/auto-replenish/**/*.{ts,tsx}',
    './src/components/stardust-boost/**/*.{ts,tsx}',
    './src/lib/**/*.{ts,tsx}',
    './src/store/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};
