import { useEffect, useState } from 'react';
import { readBook, type MarketQuote } from '@/lib/order-book';
import { formatCurrency, formatInteger } from '@/lib/utils';
import { LevelBadge, levelName } from '@/lib/charts';
import { ChevronDown, ChevronUp, ExternalLink, RefreshCw } from './icons';

export function OrderCharacter({ characterId, name, level, expanded, onToggle, detail = '买卖单' }: {
  characterId: number;
  name: string;
  level: number;
  expanded: boolean;
  onToggle: () => void;
  detail?: string;
}) {
  const linkLabel = `在新标签页打开 ${name} 的 Bangumi 角色页`;
  return (
    <div className="flex min-w-0 items-center gap-1">
      <button type="button" className="tg-book-toggle" aria-expanded={expanded}
        title={`${levelName(level)} · 单击展开或收起${detail}`} onClick={onToggle}>
        {expanded ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
        <span className="truncate">{name}</span>
        <LevelBadge level={level} />
      </button>
      {Number.isSafeInteger(characterId) && characterId > 0 && (
        <a className="tg-character-link" href={`https://bangumi.tv/character/${characterId}`}
          target="_blank" rel="noopener noreferrer" title={linkLabel} aria-label={linkLabel}>
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function BookSide({ title, rows }: { title: string; rows: MarketQuote[] }) {
  const largest = rows.reduce((max, row) => Math.max(max, row.Amount), 1);
  return (
    <div className="tg-side">
      <div className="tg-side-head"><strong>{title} · {rows.length}</strong><span>股数</span></div>
      {!rows.length && <p className="p-3 text-center text-muted-foreground">暂无{title}</p>}
      {rows.map((row, i) => (
        <div className="tg-quote" data-mine={row.mine > 0} key={i}>
          <i style={{ width: `${row.Amount / largest * 100}%` }} />
          <span>₵{formatCurrency(row.Price)}{row.Type === 1 ? ' · 冰山' : ''}</span>
          <span className="text-right">
            {row.mine > 0 && <b className="tg-mine" title="我的委托股数">我 {formatInteger(row.mine)}</b>}
            {formatInteger(row.Amount)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function OrderBook({ characterId }: { characterId: number }) {
  const [revision, setRevision] = useState(0);
  const [book, setBook] = useState<Awaited<ReturnType<typeof readBook>> | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setBook(null);
    setError('');
    readBook(characterId).then((next) => {
      if (active) setBook(next);
    }).catch((reason) => {
      if (active) setError(reason instanceof Error ? reason.message : '读取失败');
    });
    return () => { active = false; };
  }, [characterId, revision]);
  return (
    <div className="tg-book">
      <div className="tg-book-tabs">
        <strong>市场盘口</strong>
        {book && <span className="tg-mine">{book.personalLoaded ? '◆ 我的委托' : '个人委托读取失败，请刷新'}</span>}
        <button type="button" className="ml-auto flex items-center gap-1" disabled={!book && !error}
          onClick={() => setRevision((value) => value + 1)}>
          <RefreshCw className="size-3" />刷新
        </button>
      </div>
      {book ? (
        <div className="grid grid-cols-2 gap-2">
          <BookSide title="买单" rows={book.bids} />
          <BookSide title="卖单" rows={book.asks} />
        </div>
      ) : <div role="status" className="py-3 text-center">{error || '正在读取买卖单…'}</div>}
    </div>
  );
}
