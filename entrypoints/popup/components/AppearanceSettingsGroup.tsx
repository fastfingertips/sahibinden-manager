import { useSettingsSearchMatch } from '../hooks/useSettingsSearch';
import { useVisualSettings } from '../hooks/useVisualSettings';
import { RecommendedTag, SettingItem } from './SettingItems';

interface AppearanceSettingsGroupProps {
  isFullGridEnabled: boolean;
  onToggleFullGrid: () => void;
  isDownloaderEnabled: boolean;
  onToggleDownloader: () => void;
  compactViewMode: 'normal' | 'mini' | 'hidden' | 'text';
  onChangeCompactViewMode?: (mode: 'normal' | 'mini' | 'hidden' | 'text') => void;
  isCompactParamGuvendeEnabled: boolean;
  onToggleCompactParamGuvende?: () => void;
  isPriceHeatmapEnabled: boolean;
  onTogglePriceHeatmap?: () => void;
  isMarketStatsEnabled?: boolean;
  onToggleMarketStats?: () => void;
  isRealEstateCalcEnabled?: boolean;
  onToggleRealEstateCalc?: () => void;
}

export const AppearanceSettingsGroup = ({
  isFullGridEnabled,
  onToggleFullGrid,
  isDownloaderEnabled,
  onToggleDownloader,
  compactViewMode,
  onChangeCompactViewMode,
  isCompactParamGuvendeEnabled,
  onToggleCompactParamGuvende,
  isPriceHeatmapEnabled,
  onTogglePriceHeatmap,
  isMarketStatsEnabled = true,
  onToggleMarketStats,
  isRealEstateCalcEnabled = true,
  onToggleRealEstateCalc,
}: AppearanceSettingsGroupProps) => {
  const { isDarkThemeEnabled, toggleDarkTheme } = useVisualSettings();
  const showCompactView = useSettingsSearchMatch(
    'Kompakt Liste Görünümü Standart Mini Resim Resimsiz Metin Tablosu',
  );

  return (
    <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs">
      <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-2.5">
        Görünüm & Medya
      </h2>
      <div className="space-y-3">
        <SettingItem
          label="Izgara Görünümü (Tüm Resimler)"
          description="İlan sayfasındaki küçük resimleri sayfalama olmadan tek bir ızgara düzeninde listeler."
          checked={isFullGridEnabled}
          onChange={onToggleFullGrid}
          recommended="on"
        />

        <SettingItem
          label="Fotoğraf İndirici"
          description="İlan ana görseli, küçük resimler ve Mega Slideshow üzerindeki indirme butonlarını aktif eder."
          checked={isDownloaderEnabled}
          onChange={onToggleDownloader}
          recommended="on"
          borderTop
        />

        {showCompactView && (
          <div className="pt-2.5 border-t border-[#f0f0f0] dark:border-[#334155] flex flex-col space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center flex-wrap gap-1.5">
                <span className="text-[13px] font-medium text-[#222] dark:text-[#f1f5f9]">
                  Kompakt Liste Görünümü
                </span>
                <RecommendedTag text="Önerilen: Standart" />
              </span>
              <div className="inline-flex flex-wrap rounded-xs border border-[#cbd5e1] dark:border-[#475569] p-0.5 bg-[#f1f5f9] dark:bg-[#0f172a] shrink-0">
                <button
                  type="button"
                  onClick={() => onChangeCompactViewMode?.('normal')}
                  className={`text-[11px] px-2 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
                    compactViewMode === 'normal'
                      ? 'bg-white text-[#0f172a] dark:bg-[#334155] dark:text-[#f8fafc] shadow-xs'
                      : 'text-[#64748b] hover:text-[#0f172a] dark:text-[#94a3b8] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  Standart
                </button>
                <button
                  type="button"
                  onClick={() => onChangeCompactViewMode?.('mini')}
                  className={`text-[11px] px-2 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
                    compactViewMode === 'mini'
                      ? 'bg-[#0284c7] text-white shadow-xs'
                      : 'text-[#64748b] hover:text-[#0f172a] dark:text-[#94a3b8] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  Mini Resim
                </button>
                <button
                  type="button"
                  onClick={() => onChangeCompactViewMode?.('hidden')}
                  className={`text-[11px] px-2 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
                    compactViewMode === 'hidden'
                      ? 'bg-[#0284c7] text-white shadow-xs'
                      : 'text-[#64748b] hover:text-[#0f172a] dark:text-[#94a3b8] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  Resimsiz
                </button>
                <button
                  type="button"
                  onClick={() => onChangeCompactViewMode?.('text')}
                  className={`text-[11px] px-2 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
                    compactViewMode === 'text'
                      ? 'bg-[#0284c7] text-white shadow-xs'
                      : 'text-[#64748b] hover:text-[#0f172a] dark:text-[#94a3b8] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  Metin Tablosu
                </button>
              </div>
            </div>
            <p className="text-[11.5px] text-[#666] dark:text-[#94a3b8] leading-snug">
              {compactViewMode === 'mini'
                ? 'Mini Resim: Küçük resimler ve daraltılmış satırlarla sayfada çok daha fazla ilan görünür (hover ile önizleme büyür).'
                : compactViewMode === 'hidden'
                  ? 'Resimsiz: Resim sütunu tamamen gizlenir, ultra kompakt veri tablosu görünümü sunulur.'
                  : compactViewMode === 'text'
                    ? 'Metin Tablosu: Görselleri gizler; hizalı başlıklar, eşit satırlar ve okunaklı sütunlarla sade bir veri tablosu sunar.'
                    : 'Standart: Sahibinden varsayılan büyük resimli liste görünümü.'}
            </p>
          </div>
        )}

        {onToggleCompactParamGuvende && (
          <SettingItem
            label="Param Güvende İkonunu Daralt"
            description="Arama sonuçlarında 'Param Güvende' yazısını gizleyip yalnızca ikonunu gösterir; üzerine gelince genişler."
            checked={isCompactParamGuvendeEnabled}
            onChange={onToggleCompactParamGuvende}
            recommended="on"
            borderTop
          />
        )}

        {onTogglePriceHeatmap && (
          <SettingItem
            label="Fiyat Sütunu Isı Haritası"
            description="Sayfadaki ilanların fiyat sütununu ucuzdan (yeşil) pahalıya (kırmızı) göre renklendirir."
            checked={isPriceHeatmapEnabled}
            onChange={onTogglePriceHeatmap}
            recommended="off"
            borderTop
          />
        )}

        {onToggleMarketStats && (
          <SettingItem
            label="Piyasa Özeti Şeridi"
            description="Arama sonuçlarının üstünde medyan, %10–90 ortalama, kelepir eşiği ve en ucuza git butonu gösterir."
            checked={isMarketStatsEnabled}
            onChange={onToggleMarketStats}
            recommended="on"
            borderTop
          />
        )}

        {onToggleRealEstateCalc && (
          <SettingItem
            label="Emlak TL/m² & Kredi Hesaplayıcı"
            description="Emlak listelerinde birim fiyat (TL/m²) rozeti, ilan detayında taksit ve kira amortismanı gösterir."
            checked={isRealEstateCalcEnabled}
            onChange={onToggleRealEstateCalc}
            recommended="on"
            borderTop
          />
        )}

        <SettingItem
          label="Koyu Tema (Zero-Flashbang)"
          description="Sahibinden.com sayfalarını sayfa yüklenirken beyaz parlama olmadan koyu temaya geçirir."
          checked={isDarkThemeEnabled}
          onChange={toggleDarkTheme}
          recommended="off"
          borderTop
        />
      </div>
    </div>
  );
};
