import { useEffect, useRef, useState } from 'react';

/**
 * 轻量状态库，替代 zustand。
 *
 * 兼容 zustand v5 的核心 API：
 * - create()(initializer) 返回 useStore hook
 * - hook 支持 selector：useStore((s) => s.x)
 * - hook.getState() / hook.setState() / hook.subscribe(listener)
 * - set 支持对象与函数式更新，浅合并
 *
 * 订阅用 useEffect + 浅比较缓存，不依赖 useSyncExternalStore，
 * 避免 selector 返回新对象时的快照缓存问题，React / Preact 均可用。
 */

type SetState<T> = (
  partial: Partial<T> | ((state: T) => Partial<T> | T),
) => void;

type GetState<T> = () => T;

type Listener<T> = (state: T, previousState: T) => void;

type Initializer<T> = (
  set: SetState<T>,
  get: GetState<T>,
  api: StoreApi<T>,
) => T;

export interface StoreApi<T> {
  getState: GetState<T>;
  setState: SetState<T>;
  subscribe: (listener: Listener<T>) => () => void;
}

/**
 * 分片创建器类型（兼容 zustand 的 StateCreator）。
 * 只用到 (set, get) 两个参数，第三个 api 参数保留兼容。
 */
export type StateCreator<T> = (
  set: SetState<T>,
  get: GetState<T>,
  api: StoreApi<T>,
) => T;

/** 浅比较两个值是否相等 */
function shallowEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    a === null ||
    typeof b !== 'object' ||
    b === null
  ) {
    return false;
  }
  const keysA = Object.keys(a as object);
  const keysB = Object.keys(b as object);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (
      !Object.is(
        (a as Record<string, unknown>)[key],
        (b as Record<string, unknown>)[key],
      )
    ) {
      return false;
    }
  }
  return true;
}

export function create<T>() {
  return (initializer: Initializer<T>) => {
    let state: T;
    const listeners = new Set<Listener<T>>();

    const getState: GetState<T> = () => state;

    const setState: SetState<T> = (partial) => {
      const next =
        typeof partial === 'function'
          ? (partial as (s: T) => Partial<T> | T)(state)
          : partial;

      // 浅合并（与 zustand 默认行为一致）
      const merged = { ...state, ...next } as T;
      if (Object.is(merged, state)) return;

      const previous = state;
      state = merged;
      listeners.forEach((listener) => listener(state, previous));
    };

    const subscribe = (listener: Listener<T>) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    };

    const api: StoreApi<T> = { getState, setState, subscribe };

    state = initializer(setState, getState, api);

    /** React hook：支持 selector，结果浅比较后再决定是否重渲染 */
    const useStore = <S = T>(selector?: (state: T) => S): S => {
      const select = selector ?? ((s: T) => s as unknown as S);

      // 缓存 selector 结果，避免每次返回新对象导致无限重渲染
      const cache = useRef<{ has: boolean; value: S }>({
        has: false,
        value: undefined as unknown as S,
      });

      const [, forceUpdate] = useState(0);

      // selector 可能随渲染变化，用 ref 持有最新版本
      const selectRef = useRef(select);
      selectRef.current = select;

      if (!cache.current.has) {
        cache.current = { has: true, value: selectRef.current(state) };
      }

      useEffect(() => {
        return subscribe(() => {
          const next = selectRef.current(state);
          if (shallowEqual(next, cache.current.value)) return;
          cache.current = { has: true, value: next };
          forceUpdate((n) => n + 1);
        });
      }, []);

      return cache.current.value;
    };

    const hook = useStore as typeof useStore & StoreApi<T>;
    hook.getState = getState;
    hook.setState = setState;
    hook.subscribe = subscribe;

    return hook;
  };
}
