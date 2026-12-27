import { initGridMode } from './content/grid';
import { setupDownloaderState } from './content/downloader';
import {
  extractClassifiedId,
  extractClassifiedTitle,
  initVisitedTracking,
  applyVisitedToListings,
} from './content/tracker';
import { initRefurbishedMode, applyRefurbishedIgnore } from './content/refurbished';
import { initNotesMode, applyNotesToListings } from './content/ui/notes';
import { initEliminatedMode, applyEliminatedToListings } from './content/ui/eliminated';
import { handlePriceHistoryAnalytics, initPriceHistory } from './content/priceHistory';
import { initAdsMode, trackFilteredAds } from './content/ads';
import { handleMegaPhotoLightbox, lightboxStyles } from './content/ui/lightbox';
import { handleMainPhoto, mainPhotoStyles } from './content/ui/mainPhoto';
import { handleMainPageThumbnails } from './content/ui/listingThumbs';
import { handleDescriptionCopyButton } from './content/ui/descriptionCopy';
import { handleClassifiedDataCopyButton } from './content/ui/classifiedDataCopy';
import {
  initQnAMode,
  handleAutoExpandQnA,
  handleQnACopyButton,
  handleDetectUserComments,
} from './content/cqa';
import { initKeyboardNavigation } from './content/keyboardNav';
import { initUnvisitedOpener, handleUnvisitedOpenerButton } from './content/unvisitedOpener';
import { initListingFilter, handleListingFilterButton } from './content/listingFilter';
import { initCompactView, handleCompactViewButton } from './content/compactView';
import {
  initKeywordExclude,
  handleKeywordExcludeSidebar,
  applyKeywordExclude,
} from './content/keywordExclude';
import {
  initCategoryExclude,
  handleCategoryExcludeSidebar,
  applyCategoryExclude,
} from './content/categoryExclude';
import { initParamGuvende, applyParamGuvendeMode } from './content/paramGuvende';
import { initPriceHeatmap, applyPriceHeatmap } from './content/priceHeatmap';
import { initMarketStatsBar, applyMarketStatsBar } from './content/marketStatsBar';
import { initRealEstateMetrics, applyRealEstateMetrics } from './content/realEstateMetrics';
import {
  initListingConsistencyCheck,
  applyListingConsistencyCheck,
} from './content/listingConsistencyChecker';
import { initHousingRangeFilters, applyHousingRangeFilters } from './content/housingRangeFilter';
import {
  initLocationExclude,
  handleLocationExcludeSidebar,
  applyLocationExclude,
} from './content/locationExclude';
import { initCurrencyOverlay, applyCurrencyOverlay } from './content/currencyOverlay';
import { initSellerBlacklist, applySellerBlacklist } from './content/sellerBlacklist';
import { initComparePin, applyComparePinButton } from './content/comparePin';
import { initQuickPreview, applyQuickPreviewButtons } from './content/quickPreview';
import { initSiteStorageBridge } from './content/siteStorageBridge';
import { initAutoPaging50, applyAutoPaging50 } from './content/pagingSize50';
import { initDarkTheme } from './content/darkTheme';
import { initMessageShield, applyMessageShield } from './content/messageShield';
import { applyAccessRecoveryBanner, isCheckpointOrWallPage } from './content/accessRecovery';
import { initLocalPriceTracking, applyLocalPriceTracking } from './content/localPriceTracker';
import { initColumnToggle, applyColumnToggles } from './content/columnToggle';
import { handleCsvExportButton } from './content/csvExport';
import { handleLoadAllPagesButton } from './content/loadAllPages';
import { initDevBridge } from './content/devBridge';
import { commonStyles } from './content/styles/common';
import { gridStyles } from './content/styles/grid';
import { visitedStyles } from './content/styles/visited';
import { refurbishedStyles } from './content/styles/refurbished';
import { notesStyles } from './content/styles/notes';
import { priceHistoryStyles } from './content/styles/priceHistory';
import { adsStyles } from './content/styles/ads';
import { descriptionCopyStyles } from './content/styles/descriptionCopy';
import { keyboardNavStyles } from './content/styles/keyboardNav';
import { unvisitedOpenerStyles } from './content/styles/unvisitedOpener';
import { eliminatedStyles } from './content/styles/eliminated';
import { listingFilterStyles } from './content/styles/listingFilter';
import { compactViewStyles } from './content/styles/compactView';
import { keywordExcludeStyles } from './content/styles/keywordExclude';
import { toolbarStyles } from './content/styles/toolbar';
import { paramGuvendeStyles } from './content/styles/paramGuvende';
import { priceHeatmapStyles } from './content/styles/priceHeatmap';
import { marketStatsStyles } from './content/styles/marketStats';
import { realEstateStyles } from './content/styles/realEstate';
import { listingConsistencyStyles } from './content/styles/listingConsistency';
import { housingAndLocationStyles } from './content/styles/housingAndLocation';
import { currencyOverlayStyles } from './content/styles/currencyOverlay';
import { sellerBlacklistStyles } from './content/styles/sellerBlacklist';
import { comparePinStyles } from './content/styles/comparePin';
import { quickPreviewStyles } from './content/styles/quickPreview';
import { darkThemeStyles } from './content/styles/darkTheme';
import { messageShieldStyles } from './content/styles/messageShield';
import { localPriceTrackerStyles } from './content/styles/localPriceTracker';
import { columnToggleStyles } from './content/styles/columnToggle';

export default defineContentScript({
  matches: ['*://*.sahibinden.com/*'],
  async main(ctx) {
    const isExtensionEnabled = await storage.getItem<boolean>('local:isExtensionEnabled');
    if (ctx.isInvalid) return;
    if (isExtensionEnabled === false) {
      console.log('Sahibinden Manager: Pasif (Ana anahtar kapalı)');
      const unwatch = storage.watch<boolean>('local:isExtensionEnabled', (newVal) => {
        if (newVal !== false) {
          window.location.reload();
        }
      });
      ctx.onInvalidated(unwatch);
      return;
    }

    const unwatchEnabled = storage.watch<boolean>('local:isExtensionEnabled', (newVal) => {
      if (newVal === false) {
        window.location.reload();
      }
    });
    ctx.onInvalidated(unwatchEnabled);

    console.log('Sahibinden Manager: Aktif');

    const injectStyles = () => {
      const style = document.createElement('style');
      style.textContent = `
        ${commonStyles}
        ${gridStyles}
        ${lightboxStyles}
        ${mainPhotoStyles}
        ${visitedStyles}
        ${refurbishedStyles}
        ${notesStyles}
        ${priceHistoryStyles}
        ${adsStyles}
        ${descriptionCopyStyles}
        ${keyboardNavStyles}
        ${unvisitedOpenerStyles}
        ${eliminatedStyles}
        ${listingFilterStyles}
        ${compactViewStyles}
        ${keywordExcludeStyles}
        ${toolbarStyles}
        ${paramGuvendeStyles}
        ${priceHeatmapStyles}
        ${marketStatsStyles}
        ${realEstateStyles}
        ${listingConsistencyStyles}
        ${housingAndLocationStyles}
        ${currencyOverlayStyles}
        ${sellerBlacklistStyles}
        ${comparePinStyles}
        ${quickPreviewStyles}
        ${darkThemeStyles}
        ${messageShieldStyles}
        ${localPriceTrackerStyles}
        ${columnToggleStyles}
      `;
      document.head.appendChild(style);
    };

    injectStyles();
    initGridMode();
    setupDownloaderState();
    initVisitedTracking();
    initRefurbishedMode();
    initPriceHistory();
    initAdsMode();
    initKeyboardNavigation();
    initUnvisitedOpener();
    initListingFilter();
    initCompactView();
    initKeywordExclude();
    initCategoryExclude();
    initParamGuvende();
    initPriceHeatmap();
    initMarketStatsBar();
    initRealEstateMetrics();
    initListingConsistencyCheck();
    initHousingRangeFilters();
    initLocationExclude();
    initCurrencyOverlay();
    initSellerBlacklist();
    initComparePin();
    initQuickPreview();
    initSiteStorageBridge();
    initAutoPaging50();
    initDarkTheme();
    initMessageShield();
    initLocalPriceTracking();
    initColumnToggle();
    if (import.meta.env.DEV || import.meta.env.VITE_SM_QA === 'true') {
      initDevBridge();
    }

    const adId = extractClassifiedId();
    const title = extractClassifiedTitle();
    initNotesMode(adId, title, window.location.href);
    initEliminatedMode(adId, title, window.location.href);
    initQnAMode(adId, title, window.location.href);

    const getActiveAdId = () => extractClassifiedId() || 'ilan';

    let debounceTimer: number | null = null;

    const runSafe = (fn: () => void) => {
      try {
        fn();
      } catch (err) {
        console.error('Sahibinden Manager görev hatası:', err);
      }
    };

    const runTasks = () => {
      if (ctx.isInvalid) return;
      applyAccessRecoveryBanner();
      if (isCheckpointOrWallPage()) return;
      const activeAdId = getActiveAdId();
      runSafe(() => handleMegaPhotoLightbox(activeAdId));
      runSafe(() => handleMainPageThumbnails(activeAdId));
      runSafe(() => handleMainPhoto(activeAdId));
      runSafe(() => applyVisitedToListings());
      runSafe(() => applyRefurbishedIgnore());
      runSafe(() => applyNotesToListings());
      runSafe(() => applyEliminatedToListings());
      runSafe(() => handlePriceHistoryAnalytics());
      runSafe(() => handleDescriptionCopyButton());
      runSafe(() => handleClassifiedDataCopyButton());
      runSafe(() => handleAutoExpandQnA());
      runSafe(() => handleDetectUserComments());
      runSafe(() => handleQnACopyButton());
      runSafe(() => handleUnvisitedOpenerButton());
      runSafe(() => handleListingFilterButton());
      runSafe(() => handleCompactViewButton());
      runSafe(() => handleCsvExportButton());
      runSafe(() => handleLoadAllPagesButton());
      runSafe(() => handleKeywordExcludeSidebar());
      runSafe(() => applyKeywordExclude());
      runSafe(() => handleCategoryExcludeSidebar());
      runSafe(() => applyCategoryExclude());
      runSafe(() => applyParamGuvendeMode());
      runSafe(() => applyPriceHeatmap());
      runSafe(() => applyMarketStatsBar());
      runSafe(() => applyRealEstateMetrics());
      runSafe(() => applyListingConsistencyCheck());
      runSafe(() => applyHousingRangeFilters());
      runSafe(() => handleLocationExcludeSidebar());
      runSafe(() => applyLocationExclude());
      runSafe(() => applyCurrencyOverlay());
      runSafe(() => applySellerBlacklist());
      runSafe(() => applyComparePinButton());
      runSafe(() => applyQuickPreviewButtons());
      runSafe(() => applyAutoPaging50());
      runSafe(() => applyMessageShield());
      runSafe(() => applyLocalPriceTracking());
      runSafe(() => applyColumnToggles());
      runSafe(() => trackFilteredAds());
    };

    const isOurOwnElement = (node: Node | null): boolean => {
      if (!node) return false;
      const el = node instanceof HTMLElement ? node : node.parentElement;
      if (!el) return false;

      // Tablo, liste ve sayfa iskeletine ait yerel öğeler asla dahili sayılmaz
      const tag = el.tagName;
      if (
        tag === 'TR' ||
        tag === 'TD' ||
        tag === 'TH' ||
        tag === 'TBODY' ||
        tag === 'TABLE' ||
        tag === 'UL' ||
        tag === 'LI' ||
        tag === 'BODY' ||
        tag === 'HTML'
      ) {
        return false;
      }

      // Sadece eklentinin oluşturup DOM'a eklediği özel arayüz widget'ları
      return Boolean(
        el.closest(
          '.sm-visited-badges, .sm-visited-badge, .sm-local-price-badge, .sm-market-stats-bar, .sm-market-diff-badge, .sm-unit-price-badge, .sm-re-calc-card, .sm-consistency-banner, .sm-range-filter-box, .sm-exclude-location-section, .sm-fx-badge, .sm-seller-block-btn, .sm-compare-pin-btn, .sm-quick-preview-btn, .sm-quick-preview-backdrop, .sm-access-recovery-bar, .sm-msg-warning-banner, .sm-tracking-cell, .sm-tracking-header, .sm-detail-visited-banner, .sm-detail-eliminated-banner, .sm-eliminated-dropdown, .sm-row-eliminate-btn, .sm-toolbar-actions-group, .sm-unvisited-opener-btn, .sm-unvisited-opener-container, .sm-listing-filter-btn, .sm-compact-toggle-btn, .sm-csv-export-btn, .sm-load-all-li, .sm-load-all-btn, .sm-col-edge-toggle, .sm-columns-btn-wrap, .sm-exclude-keyword-section, .sm-exclude-category-section, .sm-filter-modal-backdrop, .sm-filter-modal-dialog, .sm-toast-container, .sm-copy-btn, .sm-note-dialog, .sm-notes-modal, .sm-lightbox, .sm-page-thumb-dl, .sm-main-photo-dl',
        ),
      );
    };

    const observer = new MutationObserver((mutations) => {
      if (ctx.isInvalid) return;
      // Sadece eklentinin kendi oluşturduğu UI öğelerindeki mutasyonları yok say
      const isInternal = mutations.every((m) => isOurOwnElement(m.target));
      if (isInternal) return;

      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      debounceTimer = ctx.setTimeout(() => {
        runTasks();
      }, 75);
    });

    observer.observe(document.body, { childList: true, subtree: true });
    ctx.onInvalidated(() => {
      observer.disconnect();
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer);
        debounceTimer = null;
      }
    });

    // Sayfa içi SPA / AJAX / PJAX gezinmelerini (sayfalama, filtreleme, sıralama) yakala
    const wrapHistoryMethod = (type: 'pushState' | 'replaceState') => {
      const orig = history[type];
      return function (this: History, ...args: Parameters<History['pushState']>) {
        const result = orig.apply(this, args);
        window.dispatchEvent(new Event('sm:locationchange'));
        return result;
      };
    };

    history.pushState = wrapHistoryMethod('pushState');
    history.replaceState = wrapHistoryMethod('replaceState');

    const handleNavigationChange = () => {
      runTasks();
      ctx.setTimeout(runTasks, 250);
      ctx.setTimeout(runTasks, 800);
    };

    ctx.addEventListener(window, 'popstate', handleNavigationChange);
    ctx.addEventListener(window, 'sm:locationchange', handleNavigationChange);
    ctx.addEventListener(window, 'pageshow', handleNavigationChange);

    ctx.addEventListener(document, 'visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        runTasks();
      }
    });

    // Sayfa yüklenme gecikmelerini ve dinamik listeleri kaçırmamak için periyodik kontrol
    ctx.setInterval(() => {
      if (document.visibilityState === 'visible') {
        runTasks();
      }
    }, 1500);

    // İlk çalıştırma
    runTasks();
  },
});
