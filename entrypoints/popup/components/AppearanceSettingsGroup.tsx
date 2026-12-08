import { SettingItem } from './SettingItems';

interface AppearanceSettingsGroupProps {
  isFullGridEnabled: boolean;
  onToggleFullGrid: () => void;
  isDownloaderEnabled: boolean;
  onToggleDownloader: () => void;
  compactViewMode: 'normal' | 'mini' | 'hidden';
  onChangeCompactViewMode?: (mode: 'normal' | 'mini' | 'hidden') => void;
  isCompactParamGuvendeEnabled: boolean;
  onToggleCompactParamGuvende?: () => void;
  isPriceHeatmapEnabled: boolean;
  onTogglePriceHeatmap?: () => void;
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
}: AppearanceSettingsGroupProps) => (
  <div className="p-3 rounded-sm bg-white border border-[#dbdbdb] shadow-xs">
    <h2 className="text-[10px] font-bold text-[#666] uppercase tracking-wider mb-2">
      Görünüm & Medya
    </h2>
    <div className="space-y-2.5">
      <SettingItem
        label="Izgara Görünümü (Tüm Resimler)"
        description="İlan sayfasındaki küçük resimleri sayfalama olmadan tek bir ızgara düzeninde listeler."
        checked={isFullGridEnabled}
        onChange={onToggleFullGrid}
      />

      <SettingItem
        label="Fotoğraf İndirici"
        description="İlan ana görseli, küçük resimler ve Mega Slideshow üzerindeki indirme butonlarını aktif eder."
        checked={isDownloaderEnabled}
        onChange={onToggleDownloader}
        borderTop
      />

      <div className="pt-2 border-t border-[#f0f0f0] flex flex-col space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11.5px] font-medium text-[#222]">Kompakt Liste Görünümü</span>
          <div className="inline-flex rounded-xs border border-[#cbd5e1] p-0.5 bg-[#f1f5f9]">
            <button
              type="button"
              onClick={() => onChangeCompactViewMode?.('normal')}
              className={`text-[10px] px-2 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
                compactViewMode === 'normal'
                  ? 'bg-white text-[#0f172a] shadow-xs'
                  : 'text-[#64748b] hover:text-[#0f172a]'
              }`}
            >
              Standart
            </button>
            <button
              type="button"
              onClick={() => onChangeCompactViewMode?.('mini')}
              className={`text-[10px] px-2 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
                compactViewMode === 'mini'
                  ? 'bg-[#0284c7] text-white shadow-xs'
                  : 'text-[#64748b] hover:text-[#0f172a]'
              }`}
            >
              Mini Resim
            </button>
            <button
              type="button"
              onClick={() => onChangeCompactViewMode?.('hidden')}
              className={`text-[10px] px-2 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
                compactViewMode === 'hidden'
                  ? 'bg-[#0284c7] text-white shadow-xs'
                  : 'text-[#64748b] hover:text-[#0f172a]'
              }`}
            >
              Resimsiz
            </button>
          </div>
        </div>
        <p className="text-[10px] text-[#666] leading-snug">
          {compactViewMode === 'mini'
            ? 'Mini Resim: Küçük resimler ve daraltılmış satırlarla sayfada çok daha fazla ilan görünür (hover ile önizleme büyür).'
            : compactViewMode === 'hidden'
              ? 'Resimsiz: Resim sütunu tamamen gizlenir, ultra kompakt veri tablosu görünümü sunulur.'
              : 'Standart: Sahibinden varsayılan büyük resimli liste görünümü.'}
        </p>
      </div>

      {onToggleCompactParamGuvende && (
        <SettingItem
          label="Param Güvende İkonunu Daralt"
          description="Arama sonuçlarında 'Param Güvende' yazısını gizleyip yalnızca ikonunu gösterir; üzerine gelince genişler."
          checked={isCompactParamGuvendeEnabled}
          onChange={onToggleCompactParamGuvende}
          borderTop
        />
      )}

      {onTogglePriceHeatmap && (
        <SettingItem
          label="Fiyat Sütunu Isı Haritası"
          description="Sayfadaki ilanların fiyat sütununu ucuzdan (yeşil) pahalıya (kırmızı) göre renklendirir."
          checked={isPriceHeatmapEnabled}
          onChange={onTogglePriceHeatmap}
          borderTop
        />
      )}
    </div>
  </div>
);
