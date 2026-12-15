import { useState } from 'react';
import { resetSettingsToDefaults } from '@/utils/defaultSettings';
import { AppearanceSettingsGroup } from './AppearanceSettingsGroup';
import { ConfirmButton } from './ConfirmButton';
import { DataSyncSection } from './DataSyncSection';
import { RecommendedTag, SettingItem, SettingSubItem } from './SettingItems';

interface SettingsSectionProps {
  isFullGridEnabled: boolean;
  onToggleFullGrid: () => void;
  compactViewMode?: 'normal' | 'mini' | 'hidden' | 'text';
  onChangeCompactViewMode?: (mode: 'normal' | 'mini' | 'hidden' | 'text') => void;
  isCompactParamGuvendeEnabled?: boolean;
  onToggleCompactParamGuvende?: () => void;
  isPriceHeatmapEnabled?: boolean;
  onTogglePriceHeatmap?: () => void;
  isDownloaderEnabled: boolean;
  onToggleDownloader: () => void;
  isVisitedHighlightEnabled: boolean;
  onToggleVisitedHighlight: () => void;
  isVisitedLastBadgeEnabled?: boolean;
  onToggleVisitedLastBadge?: () => void;
  isVisitedFirstBadgeEnabled?: boolean;
  onToggleVisitedFirstBadge?: () => void;
  isVisitedCommentBadgeEnabled?: boolean;
  onToggleVisitedCommentBadge?: () => void;
  isUnvisitedOpenerEnabled?: boolean;
  onToggleUnvisitedOpener?: () => void;
  unvisitedOpenerCount?: number;
  onChangeUnvisitedOpenerCount?: (count: number) => void;
  isUnvisitedOpenerShortcutEnabled?: boolean;
  onToggleUnvisitedOpenerShortcut?: () => void;
  isUnvisitedOpenerButtonEnabled?: boolean;
  onToggleUnvisitedOpenerButton?: () => void;
  isNotesEnabled: boolean;
  onToggleNotes: () => void;
  isEliminatedHighlightEnabled?: boolean;
  onToggleEliminatedHighlight?: () => void;
  isPriceHistoryEnabled: boolean;
  onTogglePriceHistory: () => void;
  isHideEliminatedEnabled?: boolean;
  onToggleHideEliminated?: () => void;
  isHideVisitedEnabled?: boolean;
  onToggleHideVisited?: () => void;
  isAutoExpandQnAEnabled: boolean;
  onToggleAutoExpandQnA: () => void;
  isKeyboardNavEnabled: boolean;
  onToggleKeyboardNav: () => void;
  isKeyboardNewTabEnabled: boolean;
  onToggleKeyboardNewTab: () => void;
  isHideRefurbishedEnabled: boolean;
  onToggleHideRefurbished: () => void;
  ignoredRefurbishedCount?: number;
  onClearIgnoredRefurbished?: () => void;
  filteredRefurbishedCount?: number;
  onClearFilteredRefurbished?: () => void;
  isHideAdsEnabled: boolean;
  onToggleHideAds: () => void;
  filteredAdsCount?: number;
  onClearFilteredAds?: () => void;
  viewedCount?: number;
  onClearHistory?: () => void;
}

export const SettingsSection = ({
  isFullGridEnabled,
  onToggleFullGrid,
  compactViewMode = 'normal',
  onChangeCompactViewMode,
  isCompactParamGuvendeEnabled = true,
  onToggleCompactParamGuvende,
  isPriceHeatmapEnabled = false,
  onTogglePriceHeatmap,
  isDownloaderEnabled,
  onToggleDownloader,
  isVisitedHighlightEnabled,
  onToggleVisitedHighlight,
  isVisitedLastBadgeEnabled = true,
  onToggleVisitedLastBadge,
  isVisitedFirstBadgeEnabled = false,
  onToggleVisitedFirstBadge,
  isVisitedCommentBadgeEnabled = true,
  onToggleVisitedCommentBadge,
  isUnvisitedOpenerEnabled = true,
  onToggleUnvisitedOpener,
  unvisitedOpenerCount = 5,
  onChangeUnvisitedOpenerCount,
  isUnvisitedOpenerShortcutEnabled = true,
  onToggleUnvisitedOpenerShortcut,
  isUnvisitedOpenerButtonEnabled = true,
  onToggleUnvisitedOpenerButton,
  isNotesEnabled,
  onToggleNotes,
  isEliminatedHighlightEnabled = true,
  onToggleEliminatedHighlight,
  isPriceHistoryEnabled,
  onTogglePriceHistory,
  isHideEliminatedEnabled = false,
  onToggleHideEliminated,
  isHideVisitedEnabled = false,
  onToggleHideVisited,
  isAutoExpandQnAEnabled,
  onToggleAutoExpandQnA,
  isKeyboardNavEnabled,
  onToggleKeyboardNav,
  isKeyboardNewTabEnabled,
  onToggleKeyboardNewTab,
  isHideRefurbishedEnabled,
  onToggleHideRefurbished,
  ignoredRefurbishedCount = 0,
  onClearIgnoredRefurbished,
  filteredRefurbishedCount = 0,
  onClearFilteredRefurbished,
  isHideAdsEnabled,
  onToggleHideAds,
  filteredAdsCount = 0,
  onClearFilteredAds,
  viewedCount = 0,
  onClearHistory,
}: SettingsSectionProps) => {
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleResetDefaults = async () => {
    await resetSettingsToDefaults();
    setResetMessage(
      'Tüm ayarlar varsayılana döndürüldü (ziyaret, not ve eleme verileriniz korundu).',
    );
  };

  return (
    <section className="space-y-2.5">
      {/* Grup 1: Görünüm ve Medya */}
      <AppearanceSettingsGroup
        isFullGridEnabled={isFullGridEnabled}
        onToggleFullGrid={onToggleFullGrid}
        isDownloaderEnabled={isDownloaderEnabled}
        onToggleDownloader={onToggleDownloader}
        compactViewMode={compactViewMode}
        onChangeCompactViewMode={onChangeCompactViewMode}
        isCompactParamGuvendeEnabled={isCompactParamGuvendeEnabled}
        onToggleCompactParamGuvende={onToggleCompactParamGuvende}
        isPriceHeatmapEnabled={isPriceHeatmapEnabled}
        onTogglePriceHeatmap={onTogglePriceHeatmap}
      />

      {/* Grup 2: Arama ve İlan Takibi */}
      <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs">
        <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-2.5">
          Arama & İlan Takibi
        </h2>
        <div className="space-y-3">
          <SettingItem
            label="Ziyaret Edilen İlanları Vurgula"
            description="Daha önce incelediğiniz ilanları liste satırında mavi vurgu çizgisi ve rozetle öne çıkarır."
            checked={isVisitedHighlightEnabled}
            onChange={onToggleVisitedHighlight}
            recommended="on"
          >
            {isVisitedHighlightEnabled && onToggleVisitedLastBadge && (
              <SettingSubItem
                label="Son Kontrol Rozeti"
                description="İlanın en son ne zaman incelendiğini gösteren rozeti görüntüler (örn: 5 dk önce bakıldı)."
                checked={isVisitedLastBadgeEnabled}
                onChange={onToggleVisitedLastBadge}
                recommended="on"
              />
            )}
            {isVisitedHighlightEnabled && onToggleVisitedFirstBadge && (
              <SettingSubItem
                label="İlk Kontrol Rozeti"
                description="İlanın ilk kez ne zaman incelendiğini gösteren rozeti görüntüler (örn: İlk: 3 gün önce)."
                checked={isVisitedFirstBadgeEnabled}
                onChange={onToggleVisitedFirstBadge}
                recommended="off"
              />
            )}
            {isVisitedHighlightEnabled && onToggleVisitedCommentBadge && (
              <SettingSubItem
                label="Soru / Yorum Rozeti"
                description="İlanda daha önce soru veya yorum paylaşıldıysa yeşil rozetle öne çıkarır (örn: Soru Soruldu)."
                checked={isVisitedCommentBadgeEnabled}
                onChange={onToggleVisitedCommentBadge}
                recommended="on"
              />
            )}
            {viewedCount > 0 && onClearHistory && (
              <div className="mt-1.5 ml-2 px-2.5 py-1.5 border border-[#e2e8f0] dark:border-[#334155] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#666] dark:text-[#94a3b8] bg-[#f8fafc] dark:bg-[#0f172a]/50 rounded-xs">
                <span>
                  İncelenen İlan Kaydı:{' '}
                  <strong className="text-[#222] dark:text-[#f1f5f9]">{viewedCount}</strong>
                </span>
                <ConfirmButton label="Geçmişi Temizle" onConfirm={onClearHistory} />
              </div>
            )}
          </SettingItem>

          <SettingItem
            label="Ziyaret Edilmemiş İlanları Aç"
            description="Arama listesinde henüz incelemediğiniz ilanları arka planda yeni sekmelerde açar."
            checked={isUnvisitedOpenerEnabled}
            onChange={onToggleUnvisitedOpener}
            recommended="on"
            borderTop
          >
            {isUnvisitedOpenerEnabled && (
              <div className="sm-sub-reveal mt-1.5 ml-2 px-2.5 py-1.5 border border-[#e2e8f0] dark:border-[#334155] flex flex-col space-y-2 bg-[#f8fafc] dark:bg-[#0f172a]/50 rounded-xs">
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#333] dark:text-[#e2e8f0]">
                    <span>Açılacak İlan Adedi:</span>
                    <RecommendedTag text="Önerilen: 5" />
                  </span>
                  <div className="flex items-center gap-1">
                    {[3, 5, 10, 20, 0].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => onChangeUnvisitedOpenerCount?.(cnt)}
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded cursor-pointer transition-colors ${
                          unvisitedOpenerCount === cnt
                            ? 'bg-[#1a4f82] text-white dark:bg-[#2563eb]'
                            : 'bg-white text-[#555] border border-[#d0dbe5] hover:bg-[#f0f6fc] dark:bg-[#1e293b] dark:text-[#cbd5e1] dark:border-[#475569] dark:hover:bg-[#334155]'
                        }`}
                        title={
                          cnt === 0
                            ? 'Sayfadaki tüm ziyaret edilmemiş ilanları açar'
                            : `${cnt} ilan açar`
                        }
                      >
                        {cnt === 0 ? 'Tümü (Max)' : cnt}
                      </button>
                    ))}
                  </div>
                </div>
                {onToggleUnvisitedOpenerShortcut && (
                  <label className="flex items-center justify-between gap-2 group cursor-pointer pt-1.5 border-t border-[#edf2f7] dark:border-[#334155]">
                    <span className="flex items-center gap-1.5 text-[11.5px] text-[#444] dark:text-[#cbd5e1] group-hover:text-[#417abb] dark:group-hover:text-[#60a5fa] transition-colors">
                      <span>Klavye Kısayolu (U tuşu)</span>
                      <RecommendedTag text="Önerilen: Açık" />
                    </span>
                    <div className="sh-switch scale-90 shrink-0">
                      <input
                        type="checkbox"
                        checked={isUnvisitedOpenerShortcutEnabled}
                        onChange={onToggleUnvisitedOpenerShortcut}
                      />
                      <div className="slider"></div>
                    </div>
                  </label>
                )}
                {onToggleUnvisitedOpenerButton && (
                  <label className="flex items-center justify-between gap-2 group cursor-pointer">
                    <span className="flex items-center gap-1.5 text-[11.5px] text-[#444] dark:text-[#cbd5e1] group-hover:text-[#417abb] dark:group-hover:text-[#60a5fa] transition-colors">
                      <span>Liste Üzerinde Hızlı Aç Butonu</span>
                      <RecommendedTag text="Önerilen: Açık" />
                    </span>
                    <div className="sh-switch scale-90 shrink-0">
                      <input
                        type="checkbox"
                        checked={isUnvisitedOpenerButtonEnabled}
                        onChange={onToggleUnvisitedOpenerButton}
                      />
                      <div className="slider"></div>
                    </div>
                  </label>
                )}
              </div>
            )}
          </SettingItem>

          <SettingItem
            label="İlan Not Defteri"
            description="İlan detayında kişisel notlar alabilmenizi ve listelerde 'Not Var' rozetiyle görebilmenizi sağlar."
            checked={isNotesEnabled}
            onChange={onToggleNotes}
            recommended="on"
            borderTop
          />

          <SettingItem
            label="Elenen İlanları Belirginleştir"
            description="Elediğiniz ilanları listede üzeri çizili ve soluk gösterir, 'Elendi' rozetiyle nedenini sunar."
            checked={isEliminatedHighlightEnabled}
            onChange={onToggleEliminatedHighlight}
            recommended="on"
            borderTop
          />

          <SettingItem
            label="Fiyat Geçmişi Analizi"
            description="Favori ilan fiyat tarihçesi sayfasında oransal değişim yüzdeleri ve istatistik özeti sunar."
            checked={isPriceHistoryEnabled}
            onChange={onTogglePriceHistory}
            recommended="on"
            borderTop
          />

          <SettingItem
            label="Soru-Cevapları Otomatik Genişlet"
            description="İlan detayındaki soru-cevap bölümünde gizli kalan tüm yanıtları otomatik olarak görünür yapar."
            checked={isAutoExpandQnAEnabled}
            onChange={onToggleAutoExpandQnA}
            recommended="on"
            borderTop
          />

          <SettingItem
            label="Klavye ile İlan Gezinimi"
            description="Arama sonuçlarında yukarı / aşağı ok tuşlarıyla ilanlar arasında gezinebilmeyi ve Enter ile ilana gidebilmeyi sağlar."
            checked={isKeyboardNavEnabled}
            onChange={onToggleKeyboardNav}
            recommended="on"
            borderTop
          >
            {isKeyboardNavEnabled && (
              <SettingSubItem
                label="Enter ile Yeni Sekmede Aç"
                description="Enter tuşuna basıldığında seçili ilanı mevcut sayfa yerine yeni sekmede açar."
                checked={isKeyboardNewTabEnabled}
                onChange={onToggleKeyboardNewTab}
                recommended="off"
              />
            )}
          </SettingItem>
        </div>
      </div>

      {/* Grup 3: Filtreleme ve Temizlik */}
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

      {/* Grup 4: Veri Yedekleme ve Birleştirme */}
      <DataSyncSection compact />

      {/* Grup 5: Ayarları Sıfırla */}
      <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
              Varsayılan Ayarlar
            </h2>
            <p className="text-[11px] text-[#666] dark:text-[#94a3b8] leading-snug mt-0.5">
              Tüm görünüm ve filtre ayarlarını sade varsayılanlara döndürür; kayıtlı verilerinizi
              silmez.
            </p>
          </div>
          <ConfirmButton
            label="Varsayılana Dön"
            confirmLabel="Ayarlar sıfırlansın mı?"
            onConfirm={() => void handleResetDefaults()}
            className="px-2.5 py-1.5 rounded-xs bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#334155] border border-[#cbd5e1] dark:bg-[#0f172a] dark:hover:bg-[#334155] dark:text-[#e2e8f0] dark:border-[#475569] text-[11.5px] font-semibold transition-colors cursor-pointer shrink-0"
          />
        </div>
        {resetMessage && (
          <div className="px-2.5 py-1.5 rounded-xs text-[11px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] dark:bg-[#052e16]/50 dark:border-[#166534] dark:text-[#86efac]">
            {resetMessage}
          </div>
        )}
      </div>
    </section>
  );
};
