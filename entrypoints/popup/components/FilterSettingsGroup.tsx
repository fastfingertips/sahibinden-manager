import { ConfirmButton } from './ConfirmButton';
import { SettingItem } from './SettingItems';

interface FilterSettingsGroupProps {
  isHideEliminatedEnabled: boolean;
  onToggleHideEliminated?: () => void;
  isHideVisitedEnabled: boolean;
  onToggleHideVisited?: () => void;
  isHideRefurbishedEnabled: boolean;
  onToggleHideRefurbished: () => void;
  ignoredRefurbishedCount: number;
  onClearIgnoredRefurbished?: () => void;
  filteredRefurbishedCount: number;
  onClearFilteredRefurbished?: () => void;
  isHideAdsEnabled: boolean;
  onToggleHideAds: () => void;
  filteredAdsCount: number;
  onClearFilteredAds?: () => void;
}

export const FilterSettingsGroup = ({
  isHideEliminatedEnabled,
  onToggleHideEliminated,
  isHideVisitedEnabled,
  onToggleHideVisited,
  isHideRefurbishedEnabled,
  onToggleHideRefurbished,
  ignoredRefurbishedCount,
  onClearIgnoredRefurbished,
  filteredRefurbishedCount,
  onClearFilteredRefurbished,
  isHideAdsEnabled,
  onToggleHideAds,
  filteredAdsCount,
  onClearFilteredAds,
}: FilterSettingsGroupProps) => (
  <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs">
    <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-2.5">
      Listeden İlan Gizleme (Filtreleme)
    </h2>
    <div className="space-y-3">
      <SettingItem
        label="Elenen İlanları Gizle"
        description="Elediğiniz ilanları arama sonuç listesinden tamamen kaldırır."
        checked={isHideEliminatedEnabled}
        onChange={onToggleHideEliminated}
        recommended="off"
      />

      <SettingItem
        label="Ziyaret Edilen İlanları Gizle"
        description="Daha önce incelediğiniz ilanları sonuç listesinden kaldırarak yeni ilanlara odaklanmanızı sağlar."
        checked={isHideVisitedEnabled}
        onChange={onToggleHideVisited}
        recommended="off"
        borderTop
      />

      <SettingItem
        label="Yenilenmiş Cihazları Gizle (Yepy)"
        description="Arama listelerinde ve tablolarda yer alan sponsorlu yenilenmiş telefon (Yepy) satır ve bloklarını gizler."
        checked={isHideRefurbishedEnabled}
        onChange={onToggleHideRefurbished}
        recommended="off"
        borderTop
      >
        {(isHideRefurbishedEnabled || ignoredRefurbishedCount > 0) && (
          <div className="mt-1.5 ml-2 px-2.5 py-1.5 border border-[#e2e8f0] dark:border-[#334155] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#666] dark:text-[#94a3b8] bg-[#f8fafc] dark:bg-[#0f172a]/50 rounded-xs">
            <div className="flex flex-col space-y-0.5">
              {isHideRefurbishedEnabled && (
                <span>
                  Filtrelenen Yepy:{' '}
                  <strong className="text-[#222] dark:text-[#f1f5f9]">
                    {filteredRefurbishedCount}
                  </strong>
                </span>
              )}
              {ignoredRefurbishedCount > 0 && (
                <span>
                  Tekil Gizlenen:{' '}
                  <strong className="text-[#222] dark:text-[#f1f5f9]">
                    {ignoredRefurbishedCount}
                  </strong>
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {filteredRefurbishedCount > 0 && onClearFilteredRefurbished && (
                <ConfirmButton label="Sıfırla" onConfirm={onClearFilteredRefurbished} />
              )}
              {ignoredRefurbishedCount > 0 && onClearIgnoredRefurbished && (
                <ConfirmButton
                  label="Gizlenenleri Aç"
                  onConfirm={onClearIgnoredRefurbished}
                  className="text-[11px] text-[#417abb] hover:text-[#2d5889] dark:text-[#60a5fa] dark:hover:text-[#93c5fd] font-medium cursor-pointer"
                />
              )}
            </div>
          </div>
        )}
      </SettingItem>

      <SettingItem
        label="Reklam & Doping Tanıtımlarını Temizle"
        description="Arama tablosundaki sponsorlu reklam satırlarını, doping tanıtım kutularını ve afiş alanlarını kaldırır."
        checked={isHideAdsEnabled}
        onChange={onToggleHideAds}
        recommended="on"
        borderTop
      >
        {isHideAdsEnabled && (
          <div className="mt-1.5 ml-2 px-2.5 py-1.5 border border-[#e2e8f0] dark:border-[#334155] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#666] dark:text-[#94a3b8] bg-[#f8fafc] dark:bg-[#0f172a]/50 rounded-xs">
            <span>
              Filtrelenen Reklam / Tanıtım:{' '}
              <strong className="text-[#222] dark:text-[#f1f5f9]">{filteredAdsCount}</strong>
            </span>
            {filteredAdsCount > 0 && onClearFilteredAds && (
              <ConfirmButton label="Sıfırla" onConfirm={onClearFilteredAds} />
            )}
          </div>
        )}
      </SettingItem>
    </div>

    {(isHideAdsEnabled || isHideRefurbishedEnabled) && (
      <div className="mt-2.5 pt-2.5 border-t border-[#f0f0f0] dark:border-[#334155] flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
        <span className="text-[#666] dark:text-[#94a3b8]">
          Toplam Filtrelenen Öğe:{' '}
          <strong className="text-[#222] dark:text-[#f1f5f9]">
            {filteredAdsCount + filteredRefurbishedCount + ignoredRefurbishedCount}
          </strong>
        </span>
        {(filteredAdsCount > 0 || filteredRefurbishedCount > 0) && (
          <ConfirmButton
            label="Sayaçları Sıfırla"
            onConfirm={() => {
              onClearFilteredAds?.();
              onClearFilteredRefurbished?.();
            }}
          />
        )}
      </div>
    )}
  </div>
);
