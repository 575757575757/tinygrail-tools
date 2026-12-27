import { getUserAssets } from '@/api/user';
import { StardustBoostDialog } from '@/components/stardust-boost';
import { Toaster } from '@/lib/toast';
import { useAutoReplenishStore } from '@/store/auto-replenish';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Coins, Gavel, Layers, Package, Sparkles, Target, X } from './icons';
import { TempleDialog } from './temple-dialog';
import { GuidepostDialog } from './guidepost-dialog';
import { AuctionCostDialog } from './auction-cost-dialog';
import { BuyOrderStatsDialog } from './buy-order-stats-dialog';

const menuItems = [
  { key: 'buy', label: '买入挂单', hint: '金额统计与自动补单', icon: Coins },
  { key: 'auction', label: '竞拍查询', hint: '按出价测算竞拍总额', icon: Gavel },
  { key: 'temple', label: '建塔补充', hint: '按目标等级计算所需股数', icon: Package },
  { key: 'guidepost', label: '虚空道标', hint: '筛选高价买单与使用道标', icon: Target },
  { key: 'stardust', label: '星光碎片', hint: '分批补充圣殿固定资产', icon: Sparkles },
] as const;
type PanelKey = (typeof menuItems)[number]['key'];

export function ToolsApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<PanelKey | null>(null);
  const hydrateForUser = useAutoReplenishStore(
    (state) => state.hydrateForUser,
  );

  // 读取当前登录用户，注入自动补单状态
  useEffect(() => {
    let cancelled = false;

    getUserAssets()
      .then((response) => {
        if (cancelled) return;
        const id =
          response.State === 0 && response.Value?.Id
            ? response.Value.Id
            : null;
        hydrateForUser(id);
      })
      .catch(() => {
        if (!cancelled) hydrateForUser(null);
      });

    return () => {
      cancelled = true;
    };
  }, [hydrateForUser]);

  const dock = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!dock.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [menuOpen]);

  return (
    <>
      <div ref={dock} className="tg-dock">
        <button
          type="button"
          className="tg-launch"
          ref={trigger}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? 'tg-tool-list' : undefined}
          title="小圣杯工具集"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X /> : <Layers />}
          工具
        </button>
        {menuOpen && (
          <nav aria-label="小圣杯工具" id="tg-tool-list">
            <div className="tg-menu-title">小圣杯工具集</div>
            {menuItems.map(({ key, label, hint, icon: Icon }) => (
              <button
                key={key}
                type="button"
                data-tool={key}
                onClick={() => {
                  trigger.current?.focus();
                  setMenuOpen(false);
                  setPanel(key);
                }}
              >
                <span className="tg-icon"><Icon /></span>
                <span>{label}<small>{hint}</small></span>
                <ArrowRight className="tg-arrow" />
              </button>
            ))}
          </nav>
        )}
      </div>

      <StardustBoostDialog
        open={panel === 'stardust'}
        onOpenChange={(value) =>
          setPanel(value ? 'stardust' : null)
        }
      />
      <BuyOrderStatsDialog
        open={panel === 'buy'}
        onOpenChange={(value) => setPanel(value ? 'buy' : null)}
      />
      <AuctionCostDialog
        open={panel === 'auction'}
        onOpenChange={(value) =>
          setPanel(value ? 'auction' : null)
        }
      />

      <GuidepostDialog
        open={panel === 'guidepost'}
        onOpenChange={(value) => setPanel(value ? 'guidepost' : null)}
      />
      <TempleDialog
        open={panel === 'temple'}
        onOpenChange={value => setPanel(value ? 'temple' : null)}
      />
      <Toaster />
    </>
  );
}
