import { useEffect, useState } from 'react';
import type { LocalPriceStore } from '@/utils/localPriceHistory';

const EXTENSION_ENABLED_KEY = 'local:isExtensionEnabled';
const COMPACT_PARAM_GUVENDE_KEY = 'local:isCompactParamGuvendeEnabled';
const PRICE_HEATMAP_KEY = 'local:isPriceHeatmapEnabled';
const MARKET_STATS_KEY = 'local:isMarketStatsEnabled';
const REAL_ESTATE_CALC_KEY = 'local:isRealEstateCalcEnabled';
const CONSISTENCY_CHECK_KEY = 'local:isConsistencyCheckEnabled';
const HOUSING_RANGE_KEY = 'local:isHousingRangeEnabled';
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
    isLocalPriceTrackingEnabled,
    localPriceHistoryCount,
    toggleExtension,
    toggleCompactParamGuvende,
    togglePriceHeatmap,
    toggleMarketStats,
    toggleRealEstateCalc,
    toggleConsistencyCheck,
    toggleHousingRange,
    toggleLocalPriceTracking,
    clearLocalPriceHistory,
  };
};
