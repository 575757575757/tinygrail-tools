import { cn } from '@/lib/utils';
import { useEffect, useState, type Ref } from 'react';

/**
 * 数字输入框，替代 react-aria-components 的 NumberField（连带省约 55 KB）。
 *
 * API 与原实现保持一致：value / minValue / maxValue / step / onChange(number)
 * / isDisabled / className。
 */
export interface InputNumberProps {
  value?: number;
  minValue?: number;
  maxValue?: number;
  step?: number;
  isDisabled?: boolean;
  className?: string;
  'aria-label'?: string;
  onChange?: (value: number) => void;
  ref?: Ref<HTMLDivElement>;
}

export function InputNumber({
  value,
  minValue,
  maxValue,
  step = 1,
  isDisabled,
  className,
  'aria-label': ariaLabel = 'number',
  onChange,
  ref,
}: InputNumberProps) {
  // 输入框文本与外部 value 解耦，允许用户临时输入空串或小数点
  const [text, setText] = useState(String(value ?? ''));

  useEffect(() => {
    const current = Number(text);
    if (text !== '' && Number.isFinite(current) && current === value) {
      return;
    }
    setText(value === undefined || value === null ? '' : String(value));
    // 仅在外部 value 变化时同步
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const clamp = (input: number) => {
    let result = input;
    if (minValue !== undefined) result = Math.max(minValue, result);
    if (maxValue !== undefined) result = Math.min(maxValue, result);
    return result;
  };

  const commit = (input: number) => {
    const next = clamp(input);
    setText(String(next));
    onChange?.(next);
  };

  const handleText = (raw: string) => {
    setText(raw);
    if (raw === '' || raw === '-' || raw === '.') return;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange?.(clamp(parsed));
  };

  const bump = (delta: number) => {
    const base = Number(text);
    const current = text === '' || !Number.isFinite(base) ? 0 : base;
    commit(current + delta);
  };

  const atMin = minValue !== undefined && Number(text) <= minValue;
  const atMax = maxValue !== undefined && Number(text) >= maxValue;

  return (
    <div className="*:not-first:mt-2">
      <div
        ref={ref}
        className={cn(
          'border-input focus-within:border-ring focus-within:ring-ring/50 relative inline-flex h-8 w-full items-center overflow-hidden rounded-md border text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px]',
          isDisabled && 'pointer-events-none opacity-50',
          className,
        )}
      >
        <input
          type="text"
          inputMode="decimal"
          aria-label={ariaLabel}
          disabled={isDisabled}
          value={text}
          onChange={(event) => handleText(event.target.value)}
          onBlur={() => {
            if (text === '' || !Number.isFinite(Number(text))) {
              commit(minValue ?? 0);
            } else {
              commit(Number(text));
            }
          }}
          className="bg-background text-foreground min-w-0 w-full grow px-2 py-1.5 text-center text-base tabular-nums outline-none"
        />
        <div className="flex h-[calc(100%+2px)] flex-col">
          <button
            type="button"
            tabIndex={-1}
            aria-label="增加"
            disabled={isDisabled || atMax}
            onClick={() => bump(step)}
            className="border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </button>
          <button
            type="button"
            tabIndex={-1}
            aria-label="减少"
            disabled={isDisabled || atMin}
            onClick={() => bump(-step)}
            className="border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px -mt-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              width="12"
              height="12"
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
        </div>
      </div>
    </div>
  );
}
