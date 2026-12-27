import React from 'react';
import ReactDOM from 'react-dom/client';
import './tools-theme.css';
import { setDialogContainer } from '@/components/ui/dialog';
import { setSelectContainer } from '@/components/ui/select';
import './tools.css';
import { ToolsApp } from './tools-app';
import { keepToolsMounted } from './mount';
import { applyToolTheme } from './theme';

const LAUNCHER_ID = 'tinygrail-tools-launcher';

/**
 * 小圣杯工具集（独立用户脚本）
 *
 * 与「Tinygrail Magic」不同，本脚本不接管页面：
 * - 右下角注入一个悬浮按钮
 * - 弹层挂载到带 .tinygrailMagic 作用域的容器里，复用现有样式
 */
const init = (): void => {
  if (document.getElementById(LAUNCHER_ID)) return;

  // 弹层容器：必须带 .tinygrailMagic，Tailwind 样式才会生效
  const portal = document.createElement('div');
  portal.id = 'tinygrail-tools-portal';
  portal.className = 'tinygrailMagic';
  setDialogContainer(portal);
  setSelectContainer(portal);

  // React 根节点：只承载右下角悬浮入口
  const launcher = document.createElement('div');
  launcher.id = LAUNCHER_ID;
  launcher.className = 'tinygrailMagic';
  keepToolsMounted(portal, launcher);

  // 固定暗色主题，只作用于工具集容器。
  applyToolTheme();

  ReactDOM.createRoot(launcher).render(
    <React.StrictMode>
      <ToolsApp />
    </React.StrictMode>,
  );
};

// 只在顶层页面注入，避免 iframe 重复
if (window.self === window.top) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}
