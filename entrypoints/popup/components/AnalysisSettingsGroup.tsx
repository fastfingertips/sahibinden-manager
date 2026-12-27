import { useVisualSettings } from '../hooks/useVisualSettings';
import { SettingItem } from './SettingItems';

export const AnalysisSettingsGroup = () => {
  const {
    isConsistencyCheckEnabled,
    toggleConsistencyCheck,
    isHousingRangeEnabled,
    toggleHousingRange,
    isCurrencyOverlayEnabled,
    toggleCurrencyOverlay,
    currencyOverlayTarget,
    changeCurrencyOverlayTarget,
  } = useVisualSettings();

  return (
    <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs">
      <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-2.5">
        Akıllı Analiz & Filtreler
      </h2>
      <div className="space-y-3">
        <SettingItem
          label="Başlık ↔ Açıklama Tutarsızlık Uyarısı"
          description="Başlıkta 'boyasız/hatasız/tramersiz' yazarken açıklama veya şemada boya/değişen/ağır hasar geçiyorsa ilan detayında uyarır."
          checked={isConsistencyCheckEnabled}
          onChange={toggleConsistencyCheck}
          recommended="on"
        />
        <SettingItem
          label="Konut Aralık Filtreleri (Min–Max)"
          description="Bina yaşı, oda sayısı, kat sayısı ve bulunduğu kat filtrelerine tek tıkla aralık seçimi ekler."
          checked={isHousingRangeEnabled}
          onChange={toggleHousingRange}
          recommended="on"
          borderTop
        />
        <SettingItem
          label="Döviz Karşılığı Gösterimi (USD / EUR)"
          description="TL fiyatlarının yanında önbellekli güncel kur üzerinden döviz karşılığını gösterir."
          checked={isCurrencyOverlayEnabled}
          onChange={toggleCurrencyOverlay}
          recommended="off"
          borderTop
        >
          {isCurrencyOverlayEnabled && (
            <div className="sm-sub-reveal mt-1.5 ml-2 flex items-center gap-1.5">
              {(['USD', 'EUR'] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => void changeCurrencyOverlayTarget(cur)}
                  className={`px-2 py-0.5 rounded-xs text-[11px] font-semibold cursor-pointer transition-colors ${
                    currencyOverlayTarget === cur
                      ? 'bg-[#417abb] text-white'
                      : 'bg-[#f1f5f9] text-[#475569] dark:bg-[#334155] dark:text-[#cbd5e1]'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>
          )}
        </SettingItem>
      </div>
    </div>
  );
};
