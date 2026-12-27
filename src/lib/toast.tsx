import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

/**
 * 轻量 Toast，替代 sonner（省 32.8 KB）。
 *
 * 用法与 sonner 保持一致：toast.success / toast.error / toast.info / toast(...)
 * 渲染由 <Toaster /> 负责，不依赖 React 树层级，任何地方都能调用。
 */

type ToastType = 'default' | 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  type: ToastType;
  message: ReactNode;
  createdAt: number;
}

const DURATION = 3200;
const MAX_VISIBLE = 4;

let seed = 0;
let items: ToastItem[] = [];
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function push(type: ToastType, message: ReactNode) {
  const id = (seed += 1);
  items = [...items, { id, type, message, createdAt: Date.now() }];
  if (items.length > MAX_VISIBLE) {
    items = items.slice(items.length - MAX_VISIBLE);
  }
  emit();
  window.setTimeout(() => dismiss(id), DURATION);
  return id;
}

function dismiss(id: number) {
  const next = items.filter((item) => item.id !== id);
  if (next.length === items.length) return;
  items = next;
  emit();
}

type ToastFn = (message: ReactNode) => number;

interface ToastApi extends ToastFn {
  success: ToastFn;
  error: ToastFn;
  info: ToastFn;
  dismiss: (id: number) => void;
}

const base = ((message: ReactNode) =>
  push('default', message)) as ToastApi;

base.success = (message: ReactNode) => push('success', message);
base.error = (message: ReactNode) => push('error', message);
base.info = (message: ReactNode) => push('info', message);
base.dismiss = dismiss;

export const toast = base;

/* ---------- 渲染 ---------- */

const containerStyle: CSSProperties = {
  position: 'fixed',
  top: 16,
  right: 16,
  zIndex: 2147483300,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  pointerEvents: 'none',
};

const TONE: Record<
  ToastType,
  { border: string; bg: string; color: string }
> = {
  default: {
    border: '#374151',
    bg: '#111827',
    color: '#e5e7eb',
  },
  success: {
    border: '#065f46',
    bg: '#064e3b',
    color: '#d1fae5',
  },
  error: {
    border: '#7f1d1d',
    bg: '#450a0a',
    color: '#fecaca',
  },
  info: {
    border: '#1e3a8a',
    bg: '#172554',
    color: '#dbeafe',
  },
};

function ToastCard({
  item,
  onClose,
}: {
  item: ToastItem;
  onClose: (id: number) => void;
}) {
  const tone = TONE[item.type];
  return (
    <div
      role="status"
      onClick={() => onClose(item.id)}
      style={{
        pointerEvents: 'auto',
        cursor: 'pointer',
        maxWidth: 360,
        padding: '10px 14px',
        borderRadius: 10,
        border: `1px solid ${tone.border}`,
        background: tone.bg,
        color: tone.color,
        fontSize: 13,
        lineHeight: 1.45,
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
        wordBreak: 'break-word',
      }}
    >
      {item.message}
    </div>
  );
}

/** Toast 容器：挂在工具集根节点即可，样式全部内联以防宿主 CSS 干扰。 */
export function Toaster() {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const listener = () => forceUpdate((n) => n + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div style={containerStyle}>
      {items.map((item) => (
        <ToastCard key={item.id} item={item} onClose={dismiss} />
      ))}
    </div>
  );
}
