import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  type AuctionInfo, type CostRow, auctionValidation, readAuction, reviseAuction,
} from '@/lib/auction-cost';
import { decodeHTMLEntities, formatCurrency, formatInteger } from '@/lib/utils';
import { LoaderCircle } from './icons';

export function AuctionEditor({ row, onBusy, onSaved, close }: {
  row: CostRow;
  onBusy: (saving: boolean) => void;
  onSaved: (row: CostRow) => void;
  close: () => void;
}) {
  const [info, setInfo] = useState<AuctionInfo | null>(null);
  const [price, setPrice] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);

  useEffect(() => {
    let active = true;
    readAuction(row).then((data) => {
      if (!active) return;
      setInfo(data);
      setPrice(String(data.price));
      setAmount(String(data.quantity));
    }).catch((reason) => {
      if (active) setError(reason instanceof Error ? reason.message : '读取竞拍失败');
    });
    return () => { active = false; };
  }, [row]);

  if (!info) {
    return <div className="tg-auction-editor" role="status">{error || '正在读取已有竞拍和英灵殿数据…'}</div>;
  }
  const unit = Number(price);
  const shares = Number(amount);
  const invalid = auctionValidation(info, unit, shares);
  const total = unit * shares;
  const save = async () => {
    if (invalid || submitting.current) return;
    if (!confirm) { setConfirm(true); return; }
    submitting.current = true;
    setSaving(true);
    onBusy(true);
    try {
      const revised = await reviseAuction(row, info, unit, shares);
      onSaved(revised);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : '提交未确认');
      setConfirm(false);
    } finally {
      onBusy(false);
      setSaving(false);
      submitting.current = false;
    }
  };

  return (
    <section className="tg-auction-editor">
      <strong>修改竞拍 · #{row.characterId} {decodeHTMLEntities(row.characterName)}</strong>
      <div className="tg-auction-metrics">
        {[
          ['竞拍人数', formatInteger(info.users)], ['竞拍数量', formatInteger(info.demand)],
          ['英灵殿', formatInteger(info.valhalla)], ['底价', info.floor ? `₵${formatCurrency(info.floor)}` : '—'],
        ].map(([label, value]) => <div key={label}>{label}<strong>{value}</strong></div>)}
      </div>
      <div>原竞拍　₵{formatCurrency(info.price)} × {formatInteger(info.quantity)} 股　合计 ₵{formatCurrency(info.price * info.quantity)}</div>
      <fieldset disabled={saving || !!error} className="grid grid-cols-2 gap-3">
        <label>价格（CC）<Input type="number" min={info.floor || 0.01} step="0.01" value={price}
          onChange={(event) => { setPrice(event.target.value); setConfirm(false); }} /></label>
        <label>数量（股）<Input type="number" min="1" step="1" value={amount}
          onChange={(event) => { setAmount(event.target.value); setConfirm(false); }} /></label>
      </fieldset>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="secondary" disabled={saving || !!error}
          onClick={() => { setAmount(String(info.valhalla)); setConfirm(false); }}>填入英灵殿股数</Button>
        <strong>新合计　{Number.isFinite(total) && total > 0 ? `₵${formatCurrency(total)}` : '—'}</strong>
      </div>
      {error ? <div className="text-red-300" role="alert">{error}。请核对原竞拍并重新测算，未自动重试。</div>
        : invalid ? <div>{invalid}</div>
        : confirm && <div className="text-amber-300">确认将出价改为 ₵{formatCurrency(unit)} × {formatInteger(shares)} 股？周六降低总额可能产生手续费，以平台结算为准。</div>}
      <div className="flex justify-end gap-2">
        <Button size="sm" variant="ghost" disabled={saving} onClick={close}>取消修改</Button>
        <Button size="sm" disabled={!!invalid || saving || !!error} onClick={save}>
          {saving && <LoaderCircle className="animate-spin" />}{confirm ? '确认提交' : '核对修改'}
        </Button>
      </div>
    </section>
  );
}
