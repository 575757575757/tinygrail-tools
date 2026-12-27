'use client';

import { cn } from '@/lib/utils';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

/**
 * 自写弹层，替代 @radix-ui/react-dialog（省约 18 KB + 连带依赖）。
 *
 * 保留的行为：受控 open/onOpenChange、Esc 关闭、点击遮罩关闭、
 * 打开时锁定背景滚动、焦点移入弹层、关闭后焦点还原、
 * 关闭按钮、aria 属性。
 */

/**
 * 全局弹层挂载容器。
 * 工具集需要把弹层渲染进带样式作用域的容器里，
 * 不设置时挂到 document.body。
 */
let dialogContainer: Element | null = null;

/** 设置弹层挂载容器 */
export const setDialogContainer = (
  container: Element | null,
) => {
  dialogContainer = container;
};

interface DialogContextValue {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const DialogContext = createContext<DialogContextValue>({
  open: false,
  setOpen: () => {},
});

interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : uncontrolled;

  const setOpen = useCallback(
    (value: boolean) => {
      if (!isControlled) setUncontrolled(value);
      onOpenChange?.(value);
    },
    [isControlled, onOpenChange],
  );

  return (
    <DialogContext.Provider value={{ open: currentOpen, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

/** 读取弹层上下文（供内部组件使用） */
export const useDialog = () => useContext(DialogContext);

function DialogTrigger({
  onClick,
  ...props
}: React.ComponentProps<'button'>) {
  const { setOpen } = useDialog();
  return (
    <button
      type="button"
      data-slot="dialog-trigger"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(true);
      }}
      {...props}
    />
  );
}

function DialogClose({
  onClick,
  ...props
}: React.ComponentProps<'button'>) {
  const { setOpen } = useDialog();
  return (
    <button
      type="button"
      data-slot="dialog-close"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(false);
      }}
      {...props}
    />
  );
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-overlay"
      data-state="open"
      className={cn(
        'animate-in fade-in-0 fixed inset-0 z-50 bg-black/50',
        className,
      )}
      {...props}
    />
  );
}

/** 可聚焦元素选择器，用于焦点移入 */
const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

interface DialogContentProps
  extends React.ComponentProps<'div'> {
  container?: Element | DocumentFragment | null;
  hideCloseButton?: boolean;
  /** 兼容 Radix 旧调用方，工具集不使用 */
  onPointerDownOutside?: (event: Event) => void;
  onInteractOutside?: (event: Event) => void;
}

function DialogContent({
  container,
  className,
  children,
  hideCloseButton = false,
  onPointerDownOutside,
  onInteractOutside,
  ...props
}: DialogContentProps) {
  const { open, setOpen } = useDialog();
  const contentRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  // Esc 关闭
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (dialogContainer?.querySelector('[data-slot="select-content"]')) return;
      if (event.key === 'Tab' && contentRef.current) {
        const nodes = Array.from(contentRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
          .filter((node) => !node.matches(':disabled') && node.tabIndex >= 0 && node.getClientRects().length);
        const first = nodes[0] ?? contentRef.current;
        const last = nodes[nodes.length - 1] ?? first;
        if (!contentRef.current.contains(document.activeElement) ||
            document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () =>
      document.removeEventListener('keydown', onKeyDown, true);
  }, [open, setOpen]);

  // 锁定背景滚动 + 记录/还原焦点
  useEffect(() => {
    if (!open) return;
    previousFocus.current =
      document.activeElement as HTMLElement | null;

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    // 焦点移入弹层内第一个可聚焦元素
    const timer = window.setTimeout(() => {
      const node = contentRef.current;
      if (!node) return;
      const target = node.querySelector<HTMLElement>(FOCUSABLE);
      (target ?? node).focus({ preventScroll: true });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = overflow;
      previousFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  const target = container ?? dialogContainer ?? document.body;

  return createPortal(
    <>
      <DialogOverlay onClick={() => setOpen(false)} />
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        data-slot="dialog-content"
        data-state="open"
        className={cn(
          'bg-background animate-in fade-in-0 zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg outline-none duration-200 sm:max-w-lg',
          className,
        )}
        {...props}
      >
        {children}
        {!hideCloseButton && (
          <DialogClose
            aria-label="关闭"
            className="ring-offset-background focus:ring-ring absolute top-4 right-4 cursor-pointer rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            <span className="sr-only">关闭</span>
          </DialogClose>
        )}
      </div>
    </>,
    target,
  );
}

function DialogHeader({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        'flex flex-col gap-2 text-center sm:text-left',
        className,
      )}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
        className,
      )}
      {...props}
    />
  );
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<'h2'>) {
  return (
    <h2
      data-slot="dialog-title"
      className={cn(
        'text-lg leading-none font-semibold',
        className,
      )}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="dialog-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
};
