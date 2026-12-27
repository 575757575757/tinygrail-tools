'use client';

import { cn } from '@/lib/utils';
import {
  createContext,
  useContext,
  useState,
  type ComponentProps,
} from 'react';

/**
 * 自写标签页，替代 @radix-ui/react-tabs。
 * 保留：受控 value / 非受控 defaultValue、onValueChange、
 * TabsContent 按 value 匹配显示、data-[state=active] 样式钩子。
 */

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue>({
  value: '',
  setValue: () => {},
});

interface TabsProps extends Omit<ComponentProps<'div'>, 'onChange'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

function Tabs({
  className,
  value,
  defaultValue = '',
  onValueChange,
  children,
  ...props
}: TabsProps) {
  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = isControlled ? value : uncontrolled;

  const setValue = (next: string) => {
    if (!isControlled) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider value={{ value: current, setValue }}>
      <div
        data-slot="tabs"
        className={cn('flex flex-col gap-2', className)}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

function TabsList({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="tablist"
      data-slot="tabs-list"
      className={cn(
        'inline-flex items-center justify-center rounded-lg bg-muted p-0.5 text-muted-foreground/70',
        className,
      )}
      {...props}
    />
  );
}

interface TabsTriggerProps extends ComponentProps<'button'> {
  value: string;
}

function TabsTrigger({
  className,
  value,
  disabled,
  onClick,
  ...props
}: TabsTriggerProps) {
  const { value: current, setValue } = useContext(TabsContext);
  const active = current === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      data-slot="tabs-trigger"
      data-state={active ? 'active' : 'inactive'}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setValue(value);
      }}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium outline-offset-2 transition-all hover:text-muted-foreground focus-visible:outline focus-visible:outline-ring/70 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm data-[state=active]:shadow-black/5',
        className,
      )}
      {...props}
    />
  );
}

interface TabsContentProps extends ComponentProps<'div'> {
  value: string;
}

function TabsContent({
  className,
  value,
  children,
  ...props
}: TabsContentProps) {
  const { value: current } = useContext(TabsContext);
  if (current !== value) return null;

  return (
    <div
      role="tabpanel"
      data-slot="tabs-content"
      data-state="active"
      className={cn(
        'mt-2 outline-offset-2 focus-visible:outline focus-visible:outline-ring/70',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
