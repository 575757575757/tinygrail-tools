/**
 * 官网会在异步加载完成后替换 body 或清空其子节点。
 * 只监听两层直接子节点，原样搬回容器，保留菜单、弹窗状态和事件监听器。
 */
export function keepToolsMounted(portal: HTMLElement, launcher: HTMLElement) {
  let watchedBody: HTMLElement | null | undefined;
  const observer = new MutationObserver(attach);

  function attach() {
    const body = document.body;
    if (body !== watchedBody) {
      observer.disconnect();
      observer.observe(document.documentElement, { childList: true });
      if (body) observer.observe(body, { childList: true });
      watchedBody = body;
    }
    if (!body) return;
    if (portal.parentNode !== body) body.appendChild(portal);
    if (launcher.parentNode !== body) body.appendChild(launcher);
  }

  attach();
  window.addEventListener('pageshow', attach);
}
