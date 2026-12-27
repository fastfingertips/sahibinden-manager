import { useState } from 'react';
import { useStats } from '../popup/hooks/useStats';
import { useVisualSettings } from '../popup/hooks/useVisualSettings';
import type { TabType } from '../popup/components/Header';
import { SettingsSection } from '../popup/components/SettingsSection';
import { NotesSection } from '../popup/components/NotesSection';
import { EliminatedSection } from '../popup/components/EliminatedSection';
import { HistorySection } from '../popup/components/HistorySection';
import { DataSyncSection } from '../popup/components/DataSyncSection';
import { ComparisonSection } from '../popup/components/ComparisonSection';
import { SiteDataSection } from '../popup/components/SiteDataSection';
import { AboutSection } from '../popup/components/AboutSection';
import { Footer } from '../popup/components/Footer';

type OptionsTabType = TabType | 'compare' | 'site-data' | 'backup';

const NAV_ITEMS: Array<{ id: OptionsTabType; label: string }> = [
  { id: 'settings', label: 'Ayarlar' },
  { id: 'notes', label: 'İlan Notları' },
  { id: 'eliminated', label: 'Elenen İlanlar' },
  { id: 'history', label: 'Ziyaret Geçmişi' },
  { id: 'compare', label: 'Karşılaştırma' },
  { id: 'site-data', label: 'Çerez & Site Verisi' },
  { id: 'backup', label: 'Yedekleme & Birleştirme' },
  { id: 'about', label: 'Hakkında' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<OptionsTabType>('settings');
  const stats = useStats();
  const visual = useVisualSettings();

  const getCount = (id: OptionsTabType): number | undefined => {
    if (id === 'notes') return stats.notesCount;
    if (id === 'eliminated') return stats.eliminatedCount;
    if (id === 'history') return stats.viewedCount;
    if (id === 'compare') return visual.compareItems.length;
    return undefined;
  };

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-[#222] dark:bg-[#0f172a] dark:text-[#e2e8f0] flex flex-col">
      {/* Üst Başlık Çubuğu */}
      <header className="bg-[#ffda00] border-b border-black/10 shadow-xs">
        <div className="max-w-5xl mx-auto px-3 sm:px-5 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex flex-col">
              <h1 className="text-[#222] font-bold text-[15px] sm:text-[17px] tracking-tight uppercase leading-none">
                Sahibinden Manager
              </h1>
              <span className="text-[10.5px] sm:text-[11px] text-[#222]/75 font-bold uppercase tracking-wider mt-1">
                Web Yönetim Paneli · {visual.isExtensionEnabled ? 'Aktif' : 'Pasif'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-sm bg-black/10 hover:bg-black/15 cursor-pointer transition-colors"
              title={
                visual.isExtensionEnabled
                  ? 'Eklentiyi geçici olarak devre dışı bırak'
                  : 'Eklentiyi yeniden etkinleştir'
              }
            >
              <span className="text-[11.5px] sm:text-[12px] font-bold text-[#222] leading-none">
                {visual.isExtensionEnabled ? 'Eklenti Açık' : 'Eklenti Kapalı'}
              </span>
              <div className="sh-switch scale-90">
                <input
                  type="checkbox"
                  checked={visual.isExtensionEnabled}
                  onChange={visual.toggleExtension}
                />
                <div className="slider"></div>
              </div>
            </label>
            <a
              href="https://www.sahibinden.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 sm:px-3 py-1.5 rounded-sm bg-[#222] text-[#ffda00] text-[11.5px] sm:text-[12px] font-semibold hover:bg-[#111] transition-colors whitespace-nowrap"
            >
              Sahibinden.com&apos;a Git
            </a>
          </div>
        </div>
      </header>

      {!visual.isExtensionEnabled && (
        <div className="max-w-5xl w-full mx-auto px-3 sm:px-5 pt-3 sm:pt-4">
          <div className="px-3.5 py-2.5 bg-[#fef2f2] border border-[#fecaca] rounded-sm text-[12px] sm:text-[12.5px] text-[#991b1b] dark:bg-[#450a0a]/40 dark:border-[#991b1b] dark:text-[#fca5a5] leading-snug">
            <span className="font-bold">Eklenti Devre Dışı:</span> Sahibinden.com sayfalarında
            hiçbir özellik çalıştırılmıyor. Yeniden etkinleştirmek için üstteki anahtarı açın.
          </div>
        </div>
      )}

      {/* Ana İçerik */}
      <div className="max-w-5xl w-full mx-auto px-3 sm:px-5 py-4 sm:py-6 flex-1 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 sm:gap-5 items-start">
        {/* Sol Gezinti ve Özet */}
        <aside className="space-y-3 md:space-y-4 md:sticky md:top-5 min-w-0">
          <nav className="p-1.5 md:p-2 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
            {NAV_ITEMS.map((item) => {
              const count = getCount(item.id);
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`shrink-0 whitespace-nowrap md:w-full px-2.5 md:px-3 py-1.5 md:py-2 rounded-xs text-left text-[12px] md:text-[13px] font-semibold flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#eff6ff] text-[#1d4ed8] dark:bg-[#1e3a5f]/70 dark:text-[#93c5fd]'
                      : 'text-[#555] hover:bg-[#f8fafc] dark:text-[#cbd5e1] dark:hover:bg-[#334155]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof count === 'number' && count > 0 && (
                    <span className="text-[10.5px] md:text-[11px] px-1.5 py-0.2 rounded-xs bg-[#f1f5f9] text-[#334155] dark:bg-[#0f172a] dark:text-[#cbd5e1] font-bold">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Hızlı İstatistikler */}
          <div className="p-3 sm:p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs space-y-2">
            <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
              Özet İstatistikler
            </h2>
            <div className="grid grid-cols-1 min-[280px]:grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-2 text-[12px]">
              <div className="p-2 rounded-xs bg-[#f8fafc] dark:bg-[#0f172a]/60">
                <div className="text-[11px] text-[#666] dark:text-[#94a3b8]">İncelenen</div>
                <div className="text-[15px] font-bold text-[#222] dark:text-[#f1f5f9]">
                  {stats.viewedCount}
                </div>
              </div>
              <div className="p-2 rounded-xs bg-[#f8fafc] dark:bg-[#0f172a]/60">
                <div className="text-[11px] text-[#666] dark:text-[#94a3b8]">Notlar</div>
                <div className="text-[15px] font-bold text-[#222] dark:text-[#f1f5f9]">
                  {stats.notesCount}
                </div>
              </div>
              <div className="p-2 rounded-xs bg-[#f8fafc] dark:bg-[#0f172a]/60">
                <div className="text-[11px] text-[#666] dark:text-[#94a3b8]">Elenen</div>
                <div className="text-[15px] font-bold text-[#b91c1c] dark:text-[#f87171]">
                  {stats.eliminatedCount}
                </div>
              </div>
              <div className="p-2 rounded-xs bg-[#f8fafc] dark:bg-[#0f172a]/60">
                <div className="text-[11px] text-[#666] dark:text-[#94a3b8]">Reklam / Yepy</div>
                <div className="text-[15px] font-bold text-[#222] dark:text-[#f1f5f9]">
                  {stats.filteredAdsCount +
                    stats.filteredRefurbishedCount +
                    stats.ignoredRefurbishedCount}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Sağ Ana Panel */}
        <main key={activeTab} className="min-w-0 sm-tab-panel">
          {activeTab === 'settings' && (
            <SettingsSection
              isFullGridEnabled={stats.isFullGridEnabled}
              onToggleFullGrid={stats.toggleFullGrid}
              compactViewMode={stats.compactViewMode}
              onChangeCompactViewMode={stats.changeCompactViewMode}
              isCompactParamGuvendeEnabled={visual.isCompactParamGuvendeEnabled}
              onToggleCompactParamGuvende={visual.toggleCompactParamGuvende}
              isPriceHeatmapEnabled={visual.isPriceHeatmapEnabled}
              onTogglePriceHeatmap={visual.togglePriceHeatmap}
              isMarketStatsEnabled={visual.isMarketStatsEnabled}
              onToggleMarketStats={visual.toggleMarketStats}
              isRealEstateCalcEnabled={visual.isRealEstateCalcEnabled}
              onToggleRealEstateCalc={visual.toggleRealEstateCalc}
              isDownloaderEnabled={stats.isDownloaderEnabled}
              onToggleDownloader={stats.toggleDownloader}
              isVisitedHighlightEnabled={stats.isVisitedHighlightEnabled}
              onToggleVisitedHighlight={stats.toggleVisitedHighlight}
              isVisitedLastBadgeEnabled={stats.isVisitedLastBadgeEnabled}
              onToggleVisitedLastBadge={stats.toggleVisitedLastBadge}
              isVisitedFirstBadgeEnabled={stats.isVisitedFirstBadgeEnabled}
              onToggleVisitedFirstBadge={stats.toggleVisitedFirstBadge}
              isVisitedCommentBadgeEnabled={stats.isVisitedCommentBadgeEnabled}
              onToggleVisitedCommentBadge={stats.toggleVisitedCommentBadge}
              isUnvisitedOpenerEnabled={stats.isUnvisitedOpenerEnabled}
              onToggleUnvisitedOpener={stats.toggleUnvisitedOpener}
              unvisitedOpenerCount={stats.unvisitedOpenerCount}
              onChangeUnvisitedOpenerCount={stats.changeUnvisitedOpenerCount}
              isUnvisitedOpenerShortcutEnabled={stats.isUnvisitedOpenerShortcutEnabled}
              onToggleUnvisitedOpenerShortcut={stats.toggleUnvisitedOpenerShortcut}
              isUnvisitedOpenerButtonEnabled={stats.isUnvisitedOpenerButtonEnabled}
              onToggleUnvisitedOpenerButton={stats.toggleUnvisitedOpenerButton}
              isNotesEnabled={stats.isNotesEnabled}
              onToggleNotes={stats.toggleNotes}
              isPriceHistoryEnabled={stats.isPriceHistoryEnabled}
              onTogglePriceHistory={stats.togglePriceHistory}
              isLocalPriceTrackingEnabled={visual.isLocalPriceTrackingEnabled}
              onToggleLocalPriceTracking={visual.toggleLocalPriceTracking}
              localPriceHistoryCount={visual.localPriceHistoryCount}
              onClearLocalPriceHistory={visual.clearLocalPriceHistory}
              isHideEliminatedEnabled={stats.isHideEliminatedEnabled}
              onToggleHideEliminated={stats.toggleHideEliminated}
              isHideVisitedEnabled={stats.isHideVisitedEnabled}
              onToggleHideVisited={stats.toggleHideVisited}
              isAutoExpandQnAEnabled={stats.isAutoExpandQnAEnabled}
              onToggleAutoExpandQnA={stats.toggleAutoExpandQnA}
              isKeyboardNavEnabled={stats.isKeyboardNavEnabled}
              onToggleKeyboardNav={stats.toggleKeyboardNav}
              isKeyboardNewTabEnabled={stats.isKeyboardNewTabEnabled}
              onToggleKeyboardNewTab={stats.toggleKeyboardNewTab}
              isHideRefurbishedEnabled={stats.isHideRefurbishedEnabled}
              onToggleHideRefurbished={stats.toggleHideRefurbished}
              ignoredRefurbishedCount={stats.ignoredRefurbishedCount}
              onClearIgnoredRefurbished={stats.clearIgnoredRefurbished}
              filteredRefurbishedCount={stats.filteredRefurbishedCount}
              onClearFilteredRefurbished={stats.clearFilteredRefurbished}
              isHideAdsEnabled={stats.isHideAdsEnabled}
              onToggleHideAds={stats.toggleHideAds}
              isEliminatedHighlightEnabled={stats.isEliminatedHighlightEnabled}
              onToggleEliminatedHighlight={stats.toggleEliminatedHighlight}
              filteredAdsCount={stats.filteredAdsCount}
              onClearFilteredAds={stats.clearFilteredAds}
              viewedCount={stats.viewedCount}
              onClearHistory={stats.clearHistory}
            />
          )}

          {activeTab === 'notes' && (
            <NotesSection
              notes={stats.notes}
              onRemoveNote={stats.removeNote}
              onClearAllNotes={stats.clearAllNotes}
              fullHeight
            />
          )}

          {activeTab === 'eliminated' && (
            <EliminatedSection
              eliminated={stats.eliminated}
              onRemoveEliminated={stats.removeEliminated}
              onClearAllEliminated={stats.clearAllEliminated}
              fullHeight
            />
          )}

          {activeTab === 'history' && (
            <HistorySection
              history={stats.history}
              onClearHistory={stats.clearHistory}
              onRemoveItem={stats.removeHistoryItem}
              fullHeight
            />
          )}

          {activeTab === 'compare' && (
            <ComparisonSection
              items={visual.compareItems}
              onRemoveItem={(id) => void visual.removeCompareItem(id)}
              onClearAll={() => void visual.clearCompareItems()}
            />
          )}

          {activeTab === 'site-data' && <SiteDataSection />}

          {activeTab === 'backup' && <DataSyncSection />}

          {activeTab === 'about' && <AboutSection />}

          <Footer />
        </main>
      </div>
    </div>
  );
}
