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
    isLocalPriceTrackingEnabled,
    localPriceHistoryCount,
    toggleExtension,
    toggleCompactParamGuvende,
    togglePriceHeatmap,
    toggleLocalPriceTracking,
    clearLocalPriceHistory,
  } = useVisualSettings();

  return (
    <div className="w-[460px] h-[580px] flex flex-col overflow-hidden bg-[#f8f8f8] text-[#222] dark:bg-[#0f172a] dark:text-[#e2e8f0] font-sans">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isExtensionEnabled={isExtensionEnabled}
        onToggleExtension={toggleExtension}
        notesCount={notesCount}
        eliminatedCount={eliminatedCount}
        historyCount={viewedCount}
      />

      {(!isExtensionEnabled || isSahibinden === false) && (
        <div className="flex-shrink-0 px-3 pt-2.5 space-y-2">
          {!isExtensionEnabled && (
            <div className="px-2.5 py-2 bg-[#fef2f2] border border-[#fecaca] rounded-sm text-[11.5px] text-[#991b1b] dark:bg-[#450a0a]/40 dark:border-[#991b1b] dark:text-[#fca5a5] leading-snug">
              <span className="font-bold">Eklenti Devre Dışı:</span> Sahibinden.com sayfalarında
              özellikler şu an çalıştırılmıyor. Yeniden açmak için üstteki anahtarı kullanın.
            </div>
          )}

          {isSahibinden === false && (
            <div className="px-2.5 py-2 bg-[#f4f7fa] border border-[#ccd8e5] rounded-sm text-[11.5px] text-[#335577] dark:bg-[#1e293b] dark:border-[#334155] dark:text-[#93c5fd] leading-snug">
              <span className="font-bold">Kapsam Dışı:</span> Bu eklenti yalnızca sahibinden.com
              alan adı üzerinde etkindir.
            </div>
          )}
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
