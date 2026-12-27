import { useEffect, useRef, useState } from 'react';
import { toast } from '@/lib/toast';

export function notifyInterrupted(hasResult: boolean, limited = false) {
  const prefix = limited ? '查询已中断，小圣杯已限流' : '查询已中断';
  const message = prefix + (hasResult ? '，已保留上一次结果' : '，未保存不完整的结果');
  toast.info(message);
  return message;
}

/** 只读查询共用。每次查询独立信号，旧请求结束时不会清除下一次的进度。 */
export function useQueryTask<T>(open: boolean, hasResult: boolean) {
  const current = useRef<AbortController | null>(null);
  const [progress, setProgress] = useState<T | null>(null);
  const [notice, setNotice] = useState('');

  function start(initial: T) {
    if (current.current) return;
    current.current = new AbortController();
    setNotice('');
    setProgress(initial);
    return current.current.signal;
  }

  function finish(signal: AbortSignal) {
    if (current.current?.signal !== signal) return;
    current.current = null;
    setProgress(null);
  }

  function interrupt() {
    const task = current.current;
    if (!task) return;
    finish(task.signal);
    task.abort();
    setNotice(notifyInterrupted(hasResult));
  }

  useEffect(() => {
    if (!open) interrupt();
  }, [open]);

  return { progress, setProgress, notice, setNotice, start, finish, interrupt };
}

export function QueryNotice({ message }: { message: string }) {
  return message ? (
    <p role="status" className="rounded-lg border border-amber-400/30 bg-amber-500/10 p-2 text-xs text-amber-300">
      {message}
    </p>
  ) : null;
}
