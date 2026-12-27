'use client';

import { cn } from '@/lib/utils';
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

/**
 * 自写下拉，替代 @radix-ui/react-select（省约 20 KB + 连带依赖）。
 *
 * 保留行为：受控 value / onValueChange、SelectValue 显示当前项文本、
 * 弹出层定位到触发器下方、点击外部/Esc 关闭、选中项打勾、
 * 挂载到 selectContainer（工具集样式作用域）。
 */

/**
 * 全局下拉层挂载容器。
 * 工具集需要把下拉层渲染进带样式作用域的容器里，
 * 不设置时挂到 document.body。
 */
let selectContainer: Element | null = null;

/** 设置下拉层挂载容器 */
export const setSelectContainer = (container: Element | null) => {
  selectContainer = container;
};

interface SelectOption {
  value: string;
  label: ReactNode;
}

interface SelectContextValue {
  value: string | undefined;
  setValue: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** 已注册的选项，用于 SelectValue 显示文本 */
  options: SelectOption[];
  registerOption: (option: SelectOption) => void;
  unregisterOption: (value: string) => void;
  /** 触发器节点，供弹出层定位 */
  triggerRef: React.RefObject<HTMLButtonElement>;
}

const SelectContext = createContext<SelectContextValue | null>(
  null,
);

function useSelectContext() {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error('Select 子组件必须放在 <Select> 内');
  }
  return context;
}

interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  children?: ReactNode;
}

function Select({
  value,
  defaultValue,
  onValueChange,
  disabled,
  children,
}: SelectProps) {
  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<SelectOption[]>([]);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const current = isControlled ? value : uncontrolled;

  const setValue = (next: string) => {
    if (!isControlled) setUncontrolled(next);
    onValueChange?.(next);
  };

  const registerOption = (option: SelectOption) => {
    setOptions((prev) => {
      const index = prev.findIndex(
        (item) => item.value === option.value,
      );
      if (index === -1) return [...prev, option];
      if (prev[index].label === option.label) return prev;
      const next = [...prev];
      next[index] = option;
      return next;
    });
  };

  const unregisterOption = (target: string) => {
    setOptions((prev) =>
      prev.filter((item) => item.value !== target),
    );
  };

  return (
    <SelectContext.Provider
      value={{
        value: current,
        setValue,
        open,
        setOpen,
        options,
        registerOption,
        unregisterOption,
        triggerRef,
      }}
    >
      <div data-slot="select" data-disabled={disabled || undefined}>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

function SelectGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="select-group"
      className={cn(className)}
      {...props}
    />
  );
}

function SelectValue({
  className,
  placeholder,
  ...props
}: ComponentProps<'span'> & { placeholder?: ReactNode }) {
  const { value, options } = useSelectContext();
  const matched = options.find((item) => item.value === value);

  return (
    <span
      data-slot="select-value"
      className={cn('line-clamp-1', className)}
      {...props}
    >
      {matched ? matched.label : (placeholder ?? value ?? '')}
    </span>
  );
}

interface SelectTriggerProps extends ComponentProps<'button'> {
  size?: 'xs' | 'sm' | 'default';
}

function SelectTrigger({
  className,
  size = 'default',
  children,
  onClick,
  disabled,
  ...props
}: SelectTriggerProps) {
  const { open, setOpen, triggerRef } = useSelectContext();

  return (
    <button
      ref={triggerRef}
      type="button"
      role="combobox"
      aria-expanded={open}
      aria-haspopup="listbox"
      data-slot="select-trigger"
      data-size={size}
      data-state={open ? 'open' : 'closed'}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(!open);
      }}
      className={cn(
        "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=xs]:h-7 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <svg
        className="size-4 opacity-50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

interface SelectContentProps extends ComponentProps<'div'> {
  container?: Element | null;
}

function SelectContent({
  className,
  children,
  container,
  ...props
}: SelectContentProps) {
  const { open, setOpen, triggerRef } = useSelectContext();
  const contentRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{
    top: number;
    left: number;
    minWidth: number;
  } | null>(null);

  // 定位到触发器正下方，宽度不小于触发器
  useLayoutEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    setStyle({
      top: rect.bottom + 4,
      left: rect.left,
      minWidth: rect.width,
    });
  }, [open, triggerRef]);

  // 点击外部 / Esc 关闭
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (contentRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, setOpen, triggerRef]);

  if (!open || !style) return null;

  const target = container ?? selectContainer ?? document.body;

  return createPortal(
    <div
      ref={contentRef}
      role="listbox"
      data-slot="select-content"
      data-state="open"
      style={{
        position: 'fixed',
        top: style.top,
        left: style.left,
        minWidth: style.minWidth,
      }}
      className={cn(
        'bg-popover text-popover-foreground animate-in fade-in-0 zoom-in-95 relative z-50 max-h-72 min-w-[8rem] origin-top overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md',
        className,
      )}
      {...props}
    >
      {children}
    </div>,
    target,
  );
}

function SelectLabel({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="select-label"
      className={cn(
        'text-muted-foreground px-2 py-1.5 text-xs',
        className,
      )}
      {...props}
    />
  );
}

interface SelectItemProps extends ComponentProps<'div'> {
  value: string;
  disabled?: boolean;
}

function SelectItem({
  className,
  children,
  value,
  disabled,
  onClick,
  ...props
}: SelectItemProps) {
  const {
    value: current,
    setValue,
    setOpen,
    registerOption,
    unregisterOption,
  } = useSelectContext();

  const selected = current === value;

  // 注册选项文本，供 SelectValue 显示
  useEffect(() => {
    registerOption({ value, label: children });
    return () => unregisterOption(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, children]);

  return (
    <div
      role="option"
      aria-selected={selected}
      data-slot="select-item"
      data-disabled={disabled || undefined}
      data-state={selected ? 'checked' : 'unchecked'}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || disabled) return;
        setValue(value);
        setOpen(false);
      }}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        !disabled && 'hover:bg-accent hover:text-accent-foreground',
        className,
      )}
      {...props}
    >
      <span className="absolute right-2 flex size-3.5 items-center justify-center">
        {selected && (
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </span>
      <span>{children}</span>
    </div>
  );
}

function SelectSeparator({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      data-slot="select-separator"
      className={cn(
        'bg-border pointer-events-none -mx-1 my-1 h-px',
        className,
      )}
      {...props}
    />
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
