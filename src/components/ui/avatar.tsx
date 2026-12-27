import { cn } from '@/lib/utils';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';

/**
 * 自写头像，替代 @radix-ui/react-avatar。
 *
 * 保留行为：图片加载成功才显示，否则显示 fallback；
 * 加载中 fallback 也显示（避免空白）。
 */

interface AvatarContextValue {
  /** 图片是否加载成功 */
  loaded: boolean;
  /** 标记加载成功 */
  markLoaded: () => void;
}

const AvatarContext = createContext<AvatarContextValue>({
  loaded: false,
  markLoaded: () => {},
});

function Avatar({ className, ...props }: ComponentProps<'span'>) {
  const [loaded, setLoaded] = useState(false);
  const markLoaded = () => setLoaded(true);

  return (
    <AvatarContext.Provider value={{ loaded, markLoaded }}>
      <span
        data-slot="avatar"
        className={cn(
          'relative flex size-8 shrink-0 overflow-hidden rounded-full',
          className,
        )}
        {...props}
      />
    </AvatarContext.Provider>
  );
}

function AvatarImage({
  className,
  src,
  onError,
  onLoad,
  ...props
}: ComponentProps<'img'>) {
  const { loaded, markLoaded } = useContext(AvatarContext);

  // src 变化时重置加载状态
  useEffect(() => {
    if (!src) return;
    const image = new window.Image();
    image.src = String(src);
    image.onload = () => markLoaded();
    // 加载失败保持 loaded=false，由 fallback 兜底
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    image.onerror = () => {};
    return () => {
      image.onload = null;
      image.onerror = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  if (!loaded) return null;

  return (
    <img
      data-slot="avatar-image"
      src={src}
      className={cn('aspect-square size-full', className)}
      onLoad={(event) => {
        markLoaded();
        onLoad?.(event);
      }}
      onError={onError}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  children,
  ...props
}: ComponentProps<'span'> & { children?: ReactNode }) {
  const { loaded } = useContext(AvatarContext);

  if (loaded) return null;

  return (
    <span
      data-slot="avatar-fallback"
      className={cn(
        'bg-muted flex size-full items-center justify-center rounded-full',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Avatar, AvatarImage, AvatarFallback };
