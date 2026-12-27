/** 工具集固定使用暗色主题（不提供切换）。 */
const CONTAINER_IDS = [
  'tinygrail-tools-portal',
  'tinygrail-tools-launcher',
];

/** 给工具集容器加上 .dark，作用域内不影响宿主页面。 */
export const applyToolTheme = (): void => {
  CONTAINER_IDS.forEach((id) => {
    document.getElementById(id)?.classList.add('dark');
  });
};
