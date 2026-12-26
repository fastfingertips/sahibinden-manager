import { useState } from 'react';
import './App.css';
import { useStats } from './hooks/useStats';
import { useVisualSettings } from './hooks/useVisualSettings';
import { useCurrentTab } from './hooks/useCurrentTab';
import { Header, type TabType } from './components/Header';
import { SettingsSection } from './components/SettingsSection';
import { NotesSection } from './components/NotesSection';
import { EliminatedSection } from './components/EliminatedSection';
import { HistorySection } from './components/HistorySection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('settings');
  const [isScopeWarningDismissed, setIsScopeWarningDismissed] = useState(false);
  const {
    isFullGridEnabled,
    compactViewMode,
    isDownloaderEnabled,
    isVisitedHighlightEnabled,
    isVisitedLastBadgeEnabled,
    isVisitedFirstBadgeEnabled,
    isVisitedCommentBadgeEnabled,
    isUnvisitedOpenerEnabled,
    unvisitedOpenerCount,
    isUnvisitedOpenerShortcutEnabled,
    isUnvisitedOpenerButtonEnabled,
    isNotesEnabled,
    isPriceHistoryEnabled,
    isHideEliminatedEnabled,
    isHideVisitedEnabled,
    isHideRefurbishedEnabled,
    isHideAdsEnabled,
    isAutoExpandQnAEnabled,
    isKeyboardNavEnabled,
    isKeyboardNewTabEnabled,
    isEliminatedHighlightEnabled,
    ignoredRefurbishedCount,
    filteredAdsCount,
    filteredRefurbishedCount,
    history,
    notes,
    eliminated,
    viewedCount,
    notesCount,
    eliminatedCount,
    toggleFullGrid,
    changeCompactViewMode,
    toggleDownloader,
    toggleVisitedHighlight,
    toggleVisitedLastBadge,
    toggleVisitedFirstBadge,
    toggleVisitedCommentBadge,
    toggleUnvisitedOpener,
    changeUnvisitedOpenerCount,
    toggleUnvisitedOpenerShortcut,
    toggleUnvisitedOpenerButton,
    toggleNotes,
    togglePriceHistory,
    toggleHideEliminated,
    toggleHideVisited,
    toggleHideRefurbished,
    toggleHideAds,
    toggleAutoExpandQnA,
    toggleKeyboardNav,
    toggleKeyboardNewTab,
    toggleEliminatedHighlight,
    clearIgnoredRefurbished,
    clearFilteredAds,
    clearFilteredRefurbished,
    removeHistoryItem,
    clearHistory,
    removeNote,
    clearAllNotes,
    removeEliminated,
    clearAllEliminated,
  } = useStats();
  const { isSahibinden } = useCurrentTab();
  const {
    isExtensionEnabled,
    isCompactParamGuvendeEnabled,
    isPriceHeatmapEnabled,
    isMarketStatsEnabled,
    isRealEstateCalcEnabled,
    isLocalPriceTrackingEnabled,
    localPriceHistoryCount,
    toggleExtension,
    toggleCompactParamGuvende,
    togglePriceHeatmap,
    toggleMarketStats,
    toggleRealEstateCalc,
    toggleLocalPriceTracking,
    clearLocalPriceHistory,
  } = useVisualSettings();

  return (
    <div className="relative w-[460px] h-[580px] flex flex-col overflow-hidden bg-[#f8f8f8] text-[#222] dark:bg-[#0f172a] dark:text-[#e2e8f0] font-sans">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isExtensionEnabled={isExtensionEnabled}
        onToggleExtension={toggleExtension}
        notesCount={notesCount}
        eliminatedCount={eliminatedCount}
        historyCount={viewedCount}
      />

      {!isExtensionEnabled && (
        <div className="flex-shrink-0 px-3 pt-2.5">
          <div className="px-2.5 py-2 bg-[#fef2f2] border border-[#fecaca] rounded-sm text-[11.5px] text-[#991b1b] dark:bg-[#450a0a]/40 dark:border-[#991b1b] dark:text-[#fca5a5] leading-snug">
            <span className="font-bold">Eklenti Devre Dışı:</span> Sahibinden.com sayfalarında
            özellikler şu an çalıştırılmıyor. Yeniden açmak için üstteki anahtarı kullanın.
          </div>
        </div>
      )}

      {isSahibinden === false && !isScopeWarningDismissed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sm-scope-warning-title"
          className="absolute inset-0 z-20 flex items-center justify-center p-6 bg-[#f8f8f8]/95 dark:bg-[#0f172a]/95 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-[340px] p-5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-md text-center space-y-3">
            <div className="mx-auto w-10 h-10 rounded-full bg-[#f0f4f8] text-[#417abb] dark:bg-[#1e3a5f]/60 dark:text-[#60a5fa] flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="space-y-1">
              <h2
                id="sm-scope-warning-title"
                className="text-[14px] font-bold text-[#222] dark:text-[#f1f5f9]"
              >
                Kapsam Dışı Sayfa
              </h2>
              <p className="text-[12px] text-[#555] dark:text-[#cbd5e1] leading-relaxed">
                Bu eklenti yalnızca <strong>sahibinden.com</strong> alan adı üzerinde etkindir.
                Diğer sitelerde eklenti özellikleri çalıştırılmaz.
              </p>
            </div>
            <div className="pt-1 flex items-center justify-center gap-2">
              <a
                href="https://www.sahibinden.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xs bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#334155] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-[#e2e8f0] text-[12px] font-semibold transition-colors"
              >
                Sahibinden.com&apos;a Git
              </a>
              <button
                type="button"
                onClick={() => setIsScopeWarningDismissed(true)}
                className="px-4 py-1.5 rounded-xs bg-[#417abb] hover:bg-[#366196] text-white text-[12px] font-semibold transition-colors cursor-pointer"
              >
                Tamam
              </button>
            </div>
          </div>
        </div>
      )}

      <main
        key={activeTab}
        className="flex-1 min-h-0 overflow-y-auto px-3 py-2.5 sm-tab-panel sm-popup-scroll"
      >
        {activeTab === 'settings' && (
          <SettingsSection
            isFullGridEnabled={isFullGridEnabled}
            onToggleFullGrid={toggleFullGrid}
            compactViewMode={compactViewMode}
            onChangeCompactViewMode={changeCompactViewMode}
            isCompactParamGuvendeEnabled={isCompactParamGuvendeEnabled}
            onToggleCompactParamGuvende={toggleCompactParamGuvende}
            isPriceHeatmapEnabled={isPriceHeatmapEnabled}
            onTogglePriceHeatmap={togglePriceHeatmap}
            isMarketStatsEnabled={isMarketStatsEnabled}
            onToggleMarketStats={toggleMarketStats}
            isRealEstateCalcEnabled={isRealEstateCalcEnabled}
            onToggleRealEstateCalc={toggleRealEstateCalc}
            isDownloaderEnabled={isDownloaderEnabled}
            onToggleDownloader={toggleDownloader}
            isVisitedHighlightEnabled={isVisitedHighlightEnabled}
            onToggleVisitedHighlight={toggleVisitedHighlight}
            isVisitedLastBadgeEnabled={isVisitedLastBadgeEnabled}
            onToggleVisitedLastBadge={toggleVisitedLastBadge}
            isVisitedFirstBadgeEnabled={isVisitedFirstBadgeEnabled}
            onToggleVisitedFirstBadge={toggleVisitedFirstBadge}
            isVisitedCommentBadgeEnabled={isVisitedCommentBadgeEnabled}
            onToggleVisitedCommentBadge={toggleVisitedCommentBadge}
            isUnvisitedOpenerEnabled={isUnvisitedOpenerEnabled}
            onToggleUnvisitedOpener={toggleUnvisitedOpener}
            unvisitedOpenerCount={unvisitedOpenerCount}
            onChangeUnvisitedOpenerCount={changeUnvisitedOpenerCount}
            isUnvisitedOpenerShortcutEnabled={isUnvisitedOpenerShortcutEnabled}
            onToggleUnvisitedOpenerShortcut={toggleUnvisitedOpenerShortcut}
            isUnvisitedOpenerButtonEnabled={isUnvisitedOpenerButtonEnabled}
            onToggleUnvisitedOpenerButton={toggleUnvisitedOpenerButton}
            isNotesEnabled={isNotesEnabled}
            onToggleNotes={toggleNotes}
            isPriceHistoryEnabled={isPriceHistoryEnabled}
            onTogglePriceHistory={togglePriceHistory}
            isLocalPriceTrackingEnabled={isLocalPriceTrackingEnabled}
            onToggleLocalPriceTracking={toggleLocalPriceTracking}
            localPriceHistoryCount={localPriceHistoryCount}
            onClearLocalPriceHistory={clearLocalPriceHistory}
            isHideEliminatedEnabled={isHideEliminatedEnabled}
            onToggleHideEliminated={toggleHideEliminated}
            isHideVisitedEnabled={isHideVisitedEnabled}
            onToggleHideVisited={toggleHideVisited}
            isAutoExpandQnAEnabled={isAutoExpandQnAEnabled}
            onToggleAutoExpandQnA={toggleAutoExpandQnA}
            isKeyboardNavEnabled={isKeyboardNavEnabled}
            onToggleKeyboardNav={toggleKeyboardNav}
            isKeyboardNewTabEnabled={isKeyboardNewTabEnabled}
            onToggleKeyboardNewTab={toggleKeyboardNewTab}
            isHideRefurbishedEnabled={isHideRefurbishedEnabled}
            onToggleHideRefurbished={toggleHideRefurbished}
            ignoredRefurbishedCount={ignoredRefurbishedCount}
            onClearIgnoredRefurbished={clearIgnoredRefurbished}
            filteredRefurbishedCount={filteredRefurbishedCount}
            onClearFilteredRefurbished={clearFilteredRefurbished}
            isHideAdsEnabled={isHideAdsEnabled}
            onToggleHideAds={toggleHideAds}
            isEliminatedHighlightEnabled={isEliminatedHighlightEnabled}
            onToggleEliminatedHighlight={toggleEliminatedHighlight}
            filteredAdsCount={filteredAdsCount}
            onClearFilteredAds={clearFilteredAds}
            viewedCount={viewedCount}
            onClearHistory={clearHistory}
          />
        )}

        {activeTab === 'notes' && (
          <NotesSection notes={notes} onRemoveNote={removeNote} onClearAllNotes={clearAllNotes} />
        )}

        {activeTab === 'eliminated' && (
          <EliminatedSection
            eliminated={eliminated}
            onRemoveEliminated={removeEliminated}
            onClearAllEliminated={clearAllEliminated}
          />
        )}

        {activeTab === 'history' && (
          <HistorySection
            history={history}
            onClearHistory={clearHistory}
            onRemoveItem={removeHistoryItem}
          />
        )}

        {activeTab === 'about' && <AboutSection />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
