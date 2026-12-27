import { useEffect, useState } from 'react';
import type { LocalPriceStore } from '@/utils/localPriceHistory';
import type { BlockedSellerStore } from '@/utils/sellerBlacklist';
import { COMPARE_STORAGE_KEY, type CompareListingItem } from '@/utils/compareListings';

const EXTENSION_ENABLED_KEY = 'local:isExtensionEnabled';
const COMPACT_PARAM_GUVENDE_KEY = 'local:isCompactParamGuvendeEnabled';
const PRICE_HEATMAP_KEY = 'local:isPriceHeatmapEnabled';
const MARKET_STATS_KEY = 'local:isMarketStatsEnabled';
const REAL_ESTATE_CALC_KEY = 'local:isRealEstateCalcEnabled';
const CONSISTENCY_CHECK_KEY = 'local:isConsistencyCheckEnabled';
const HOUSING_RANGE_KEY = 'local:isHousingRangeEnabled';
const CURRENCY_OVERLAY_KEY = 'local:isCurrencyOverlayEnabled';
const CURRENCY_TARGET_KEY = 'local:currencyOverlayTarget';
const SELLER_BLACKLIST_ENABLED_KEY = 'local:isSellerBlacklistEnabled';
const BLOCKED_SELLERS_KEY = 'local:blocked-sellers';
const QUICK_PREVIEW_KEY = 'local:isQuickPreviewEnabled';
const OPEN_ON_INACTIVE_ICON_KEY = 'local:openSahibindenOnInactiveIconClick';
const AUTO_PAGING_50_KEY = 'local:isAutoPaging50Enabled';
const DARK_THEME_KEY = 'local:isDarkThemeEnabled';
const MESSAGE_SHIELD_KEY = 'local:isMessageShieldEnabled';
const LOCAL_PRICE_TRACKING_KEY = 'local:isLocalPriceTrackingEnabled';
const LOCAL_PRICE_HISTORY_KEY = 'local:price-history';

export const useVisualSettings = () => {
  const [isExtensionEnabled, setIsExtensionEnabled] = useState(true);
  const [isCompactParamGuvendeEnabled, setIsCompactParamGuvendeEnabled] = useState(true);
  const [isPriceHeatmapEnabled, setIsPriceHeatmapEnabled] = useState(false);
  const [isMarketStatsEnabled, setIsMarketStatsEnabled] = useState(true);
  const [isRealEstateCalcEnabled, setIsRealEstateCalcEnabled] = useState(true);
  const [isConsistencyCheckEnabled, setIsConsistencyCheckEnabled] = useState(true);
  const [isHousingRangeEnabled, setIsHousingRangeEnabled] = useState(true);
  const [isCurrencyOverlayEnabled, setIsCurrencyOverlayEnabled] = useState(false);
  const [currencyOverlayTarget, setCurrencyOverlayTarget] = useState<'USD' | 'EUR'>('USD');
  const [isSellerBlacklistEnabled, setIsSellerBlacklistEnabled] = useState(true);
  const [blockedSellersCount, setBlockedSellersCount] = useState(0);
  const [isQuickPreviewEnabled, setIsQuickPreviewEnabled] = useState(true);
  const [openSahibindenOnInactiveIconClick, setOpenSahibindenOnInactiveIconClick] = useState(false);
  const [isAutoPaging50Enabled, setIsAutoPaging50Enabled] = useState(false);
  const [isDarkThemeEnabled, setIsDarkThemeEnabled] = useState(false);
  const [isMessageShieldEnabled, setIsMessageShieldEnabled] = useState(true);
  const [compareItems, setCompareItems] = useState<CompareListingItem[]>([]);
  const [isLocalPriceTrackingEnabled, setIsLocalPriceTrackingEnabled] = useState(true);
  const [localPriceHistoryCount, setLocalPriceHistoryCount] = useState(0);

  useEffect(() => {
    storage.getItem<boolean>(EXTENSION_ENABLED_KEY).then((val) => {
      setIsExtensionEnabled(val !== false);
    });
    storage.getItem<boolean>(COMPACT_PARAM_GUVENDE_KEY).then((val) => {
      setIsCompactParamGuvendeEnabled(val !== false);
    });
    storage.getItem<boolean>(PRICE_HEATMAP_KEY).then((val) => {
      setIsPriceHeatmapEnabled(val === true);
    });
    storage.getItem<boolean>(MARKET_STATS_KEY).then((val) => {
      setIsMarketStatsEnabled(val !== false);
    });
    storage.getItem<boolean>(REAL_ESTATE_CALC_KEY).then((val) => {
      setIsRealEstateCalcEnabled(val !== false);
    });
    storage.getItem<boolean>(CONSISTENCY_CHECK_KEY).then((val) => {
      setIsConsistencyCheckEnabled(val !== false);
    });
    storage.getItem<boolean>(HOUSING_RANGE_KEY).then((val) => {
      setIsHousingRangeEnabled(val !== false);
    });
    storage.getItem<boolean>(CURRENCY_OVERLAY_KEY).then((val) => {
      setIsCurrencyOverlayEnabled(val === true);
    });
    storage.getItem<'USD' | 'EUR'>(CURRENCY_TARGET_KEY).then((val) => {
      setCurrencyOverlayTarget(val === 'EUR' ? 'EUR' : 'USD');
    });
    storage.getItem<boolean>(SELLER_BLACKLIST_ENABLED_KEY).then((val) => {
      setIsSellerBlacklistEnabled(val !== false);
    });
    storage.getItem<BlockedSellerStore>(BLOCKED_SELLERS_KEY).then((store) => {
      setBlockedSellersCount(store ? Object.keys(store).length : 0);
    });
    storage.getItem<boolean>(QUICK_PREVIEW_KEY).then((val) => {
      setIsQuickPreviewEnabled(val !== false);
    });
    storage.getItem<boolean>(OPEN_ON_INACTIVE_ICON_KEY).then((val) => {
      setOpenSahibindenOnInactiveIconClick(val === true);
    });
    storage.getItem<boolean>(AUTO_PAGING_50_KEY).then((val) => {
      setIsAutoPaging50Enabled(val === true);
    });
    storage.getItem<boolean>(DARK_THEME_KEY).then((val) => {
      setIsDarkThemeEnabled(val === true);
    });
    storage.getItem<boolean>(MESSAGE_SHIELD_KEY).then((val) => {
      setIsMessageShieldEnabled(val !== false);
    });
    storage.getItem<CompareListingItem[]>(COMPARE_STORAGE_KEY).then((list) => {
      setCompareItems(Array.isArray(list) ? list : []);
    });
    storage.getItem<boolean>(LOCAL_PRICE_TRACKING_KEY).then((val) => {
      setIsLocalPriceTrackingEnabled(val !== false);
    });
    storage.getItem<LocalPriceStore>(LOCAL_PRICE_HISTORY_KEY).then((store) => {
      setLocalPriceHistoryCount(store ? Object.keys(store).length : 0);
    });

    const unwatchExtension = storage.watch<boolean>(EXTENSION_ENABLED_KEY, (newVal) => {
      setIsExtensionEnabled(newVal !== false);
    });
    const unwatchParamGuvende = storage.watch<boolean>(COMPACT_PARAM_GUVENDE_KEY, (newVal) => {
      setIsCompactParamGuvendeEnabled(newVal !== false);
    });
    const unwatchPriceHeatmap = storage.watch<boolean>(PRICE_HEATMAP_KEY, (newVal) => {
      setIsPriceHeatmapEnabled(newVal === true);
    });
    const unwatchMarketStats = storage.watch<boolean>(MARKET_STATS_KEY, (newVal) => {
      setIsMarketStatsEnabled(newVal !== false);
    });
    const unwatchRealEstateCalc = storage.watch<boolean>(REAL_ESTATE_CALC_KEY, (newVal) => {
      setIsRealEstateCalcEnabled(newVal !== false);
    });
    const unwatchConsistencyCheck = storage.watch<boolean>(CONSISTENCY_CHECK_KEY, (newVal) => {
      setIsConsistencyCheckEnabled(newVal !== false);
    });
    const unwatchHousingRange = storage.watch<boolean>(HOUSING_RANGE_KEY, (newVal) => {
      setIsHousingRangeEnabled(newVal !== false);
    });
    const unwatchCurrencyOverlay = storage.watch<boolean>(CURRENCY_OVERLAY_KEY, (newVal) => {
      setIsCurrencyOverlayEnabled(newVal === true);
    });
    const unwatchCurrencyTarget = storage.watch<'USD' | 'EUR'>(CURRENCY_TARGET_KEY, (newVal) => {
      setCurrencyOverlayTarget(newVal === 'EUR' ? 'EUR' : 'USD');
    });
    const unwatchSellerEnabled = storage.watch<boolean>(SELLER_BLACKLIST_ENABLED_KEY, (newVal) => {
      setIsSellerBlacklistEnabled(newVal !== false);
    });
    const unwatchBlockedSellers = storage.watch<BlockedSellerStore>(
      BLOCKED_SELLERS_KEY,
      (newStore) => {
        setBlockedSellersCount(newStore ? Object.keys(newStore).length : 0);
      },
    );
    const unwatchCompareItems = storage.watch<CompareListingItem[]>(
      COMPARE_STORAGE_KEY,
      (newList) => {
        setCompareItems(Array.isArray(newList) ? newList : []);
      },
    );
    const unwatchQuickPreview = storage.watch<boolean>(QUICK_PREVIEW_KEY, (newVal) => {
      setIsQuickPreviewEnabled(newVal !== false);
    });
    const unwatchInactiveIcon = storage.watch<boolean>(OPEN_ON_INACTIVE_ICON_KEY, (newVal) => {
      setOpenSahibindenOnInactiveIconClick(newVal === true);
    });
    const unwatchAutoPaging50 = storage.watch<boolean>(AUTO_PAGING_50_KEY, (newVal) => {
      setIsAutoPaging50Enabled(newVal === true);
    });
    const unwatchDarkTheme = storage.watch<boolean>(DARK_THEME_KEY, (newVal) => {
      setIsDarkThemeEnabled(newVal === true);
    });
    const unwatchMessageShield = storage.watch<boolean>(MESSAGE_SHIELD_KEY, (newVal) => {
      setIsMessageShieldEnabled(newVal !== false);
    });
    const unwatchLocalPriceTracking = storage.watch<boolean>(LOCAL_PRICE_TRACKING_KEY, (newVal) => {
      setIsLocalPriceTrackingEnabled(newVal !== false);
    });
    const unwatchPriceHistory = storage.watch<LocalPriceStore>(
      LOCAL_PRICE_HISTORY_KEY,
      (newStore) => {
        setLocalPriceHistoryCount(newStore ? Object.keys(newStore).length : 0);
      },
    );

    return () => {
      unwatchExtension();
      unwatchParamGuvende();
      unwatchPriceHeatmap();
      unwatchMarketStats();
      unwatchRealEstateCalc();
      unwatchConsistencyCheck();
      unwatchHousingRange();
      unwatchCurrencyOverlay();
      unwatchCurrencyTarget();
      unwatchSellerEnabled();
      unwatchBlockedSellers();
      unwatchCompareItems();
      unwatchQuickPreview();
      unwatchInactiveIcon();
      unwatchAutoPaging50();
      unwatchDarkTheme();
      unwatchMessageShield();
      unwatchLocalPriceTracking();
      unwatchPriceHistory();
    };
  }, []);

  const toggleExtension = async () => {
    const next = !isExtensionEnabled;
    setIsExtensionEnabled(next);
    await storage.setItem(EXTENSION_ENABLED_KEY, next);
  };

  const toggleCompactParamGuvende = async () => {
    const next = !isCompactParamGuvendeEnabled;
    setIsCompactParamGuvendeEnabled(next);
    await storage.setItem(COMPACT_PARAM_GUVENDE_KEY, next);
  };

  const togglePriceHeatmap = async () => {
    const next = !isPriceHeatmapEnabled;
    setIsPriceHeatmapEnabled(next);
    await storage.setItem(PRICE_HEATMAP_KEY, next);
  };

  const toggleMarketStats = async () => {
    const next = !isMarketStatsEnabled;
    setIsMarketStatsEnabled(next);
    await storage.setItem(MARKET_STATS_KEY, next);
  };

  const toggleRealEstateCalc = async () => {
    const next = !isRealEstateCalcEnabled;
    setIsRealEstateCalcEnabled(next);
    await storage.setItem(REAL_ESTATE_CALC_KEY, next);
  };

  const toggleConsistencyCheck = async () => {
    const next = !isConsistencyCheckEnabled;
    setIsConsistencyCheckEnabled(next);
    await storage.setItem(CONSISTENCY_CHECK_KEY, next);
  };

  const toggleHousingRange = async () => {
    const next = !isHousingRangeEnabled;
    setIsHousingRangeEnabled(next);
    await storage.setItem(HOUSING_RANGE_KEY, next);
  };

  const toggleCurrencyOverlay = async () => {
    const next = !isCurrencyOverlayEnabled;
    setIsCurrencyOverlayEnabled(next);
    await storage.setItem(CURRENCY_OVERLAY_KEY, next);
  };

  const changeCurrencyOverlayTarget = async (target: 'USD' | 'EUR') => {
    setCurrencyOverlayTarget(target);
    await storage.setItem(CURRENCY_TARGET_KEY, target);
  };

  const toggleSellerBlacklist = async () => {
    const next = !isSellerBlacklistEnabled;
    setIsSellerBlacklistEnabled(next);
    await storage.setItem(SELLER_BLACKLIST_ENABLED_KEY, next);
  };

  const clearBlockedSellers = async () => {
    setBlockedSellersCount(0);
    await storage.removeItem(BLOCKED_SELLERS_KEY);
  };

  const removeCompareItem = async (id: string) => {
    const next = compareItems.filter((item) => item.id !== id);
    setCompareItems(next);
    await storage.setItem(COMPARE_STORAGE_KEY, next);
  };

  const clearCompareItems = async () => {
    setCompareItems([]);
    await storage.removeItem(COMPARE_STORAGE_KEY);
  };

  const toggleQuickPreview = async () => {
    const next = !isQuickPreviewEnabled;
    setIsQuickPreviewEnabled(next);
    await storage.setItem(QUICK_PREVIEW_KEY, next);
  };

  const toggleOpenOnInactiveIcon = async () => {
    const next = !openSahibindenOnInactiveIconClick;
    setOpenSahibindenOnInactiveIconClick(next);
    await storage.setItem(OPEN_ON_INACTIVE_ICON_KEY, next);
  };

  const toggleAutoPaging50 = async () => {
    const next = !isAutoPaging50Enabled;
    setIsAutoPaging50Enabled(next);
    await storage.setItem(AUTO_PAGING_50_KEY, next);
  };

  const toggleDarkTheme = async () => {
    const next = !isDarkThemeEnabled;
    setIsDarkThemeEnabled(next);
    await storage.setItem(DARK_THEME_KEY, next);
  };

  const toggleMessageShield = async () => {
    const next = !isMessageShieldEnabled;
    setIsMessageShieldEnabled(next);
    await storage.setItem(MESSAGE_SHIELD_KEY, next);
  };

  const toggleLocalPriceTracking = async () => {
    const next = !isLocalPriceTrackingEnabled;
    setIsLocalPriceTrackingEnabled(next);
    await storage.setItem(LOCAL_PRICE_TRACKING_KEY, next);
  };

  const clearLocalPriceHistory = async () => {
    setLocalPriceHistoryCount(0);
    await storage.removeItem(LOCAL_PRICE_HISTORY_KEY);
  };

  return {
    isExtensionEnabled,
    isCompactParamGuvendeEnabled,
    isPriceHeatmapEnabled,
    isMarketStatsEnabled,
    isRealEstateCalcEnabled,
    isConsistencyCheckEnabled,
    isHousingRangeEnabled,
    isCurrencyOverlayEnabled,
    currencyOverlayTarget,
    isSellerBlacklistEnabled,
    blockedSellersCount,
    isQuickPreviewEnabled,
    openSahibindenOnInactiveIconClick,
    isAutoPaging50Enabled,
    isDarkThemeEnabled,
    isMessageShieldEnabled,
    compareItems,
    isLocalPriceTrackingEnabled,
    localPriceHistoryCount,
    toggleExtension,
    toggleCompactParamGuvende,
    togglePriceHeatmap,
    toggleMarketStats,
    toggleRealEstateCalc,
    toggleConsistencyCheck,
    toggleHousingRange,
    toggleCurrencyOverlay,
    changeCurrencyOverlayTarget,
    toggleSellerBlacklist,
    clearBlockedSellers,
    toggleQuickPreview,
    toggleOpenOnInactiveIcon,
    toggleAutoPaging50,
    toggleDarkTheme,
    toggleMessageShield,
    removeCompareItem,
    clearCompareItems,
    toggleLocalPriceTracking,
    clearLocalPriceHistory,
  };
};
