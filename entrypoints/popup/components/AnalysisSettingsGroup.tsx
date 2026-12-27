import { useVisualSettings } from '../hooks/useVisualSettings';
import { ConfirmButton } from './ConfirmButton';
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
    isSellerBlacklistEnabled,
    toggleSellerBlacklist,
    blockedSellersCount,
    clearBlockedSellers,
    isQuickPreviewEnabled,
    toggleQuickPreview,
    openSahibindenOnInactiveIconClick,
    toggleOpenOnInactiveIcon,
    isAutoPaging50Enabled,
    toggleAutoPaging50,
    isMessageShieldEnabled,
    toggleMessageShield,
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
        <SettingItem
          label="Satıcı / Galeri Kara Listesi"
          description="İlan detayından engellediğiniz satıcı veya galerilerin tüm ilanlarını arama listesinde gizler."
          checked={isSellerBlacklistEnabled}
          onChange={toggleSellerBlacklist}
          recommended="on"
          borderTop
        >
          <div className="mt-1.5 flex items-center justify-between text-[11px] bg-[#f8fafc] dark:bg-[#0f172a]/50 px-2.5 py-1.5 rounded-xs border border-[#eee] dark:border-[#334155]">
            <span className="text-[#555] dark:text-[#cbd5e1]">
              Engellenen Satıcı:{' '}
              <strong className="text-[#222] dark:text-[#f1f5f9]">{blockedSellersCount}</strong>
            </span>
            {blockedSellersCount > 0 && (
              <ConfirmButton label="Temizle" onConfirm={clearBlockedSellers} />
            )}
          </div>
        </SettingItem>
        <SettingItem
          label="Hızlı İlan Önizleme (Önizle Butonu)"
          description="Arama satırlarına sekme açmadan detay, teknik özellik ve tutarlılık özeti gösteren isteğe bağlı önizleme butonu ekler."
          checked={isQuickPreviewEnabled}
          onChange={toggleQuickPreview}
          recommended="on"
          borderTop
        />
        <SettingItem
          label="Gri İkona Tıklayınca Sahibinden.com'u Aç"
          description="Farklı bir sekmedeyken (eklenti ikonu griyken) ikona tıklandığında popup yerine doğrudan Sahibinden.com sekmesi açar."
          checked={openSahibindenOnInactiveIconClick}
          onChange={toggleOpenOnInactiveIcon}
          recommended="off"
          borderTop
        />
        <SettingItem
          label="Varsayılan 50 İlan Göster (pagingSize=50)"
          description="Arama sayfalarında açıkça sayfa boyutu seçilmemişse otomatik olarak sayfada 50 ilan gösterir."
          checked={isAutoPaging50Enabled}
          onChange={toggleAutoPaging50}
          recommended="off"
          borderTop
        />
        <SettingItem
          label="Mesajlar Güvenlik Kalkanı"
          description="/mesajlar ekranında doğrulanmamış dış bağlantıları ve şüpheli kapora/ödeme mesajlarını uyarır."
          checked={isMessageShieldEnabled}
          onChange={toggleMessageShield}
          recommended="on"
          borderTop
        />
      </div>
    </div>
  );
};
