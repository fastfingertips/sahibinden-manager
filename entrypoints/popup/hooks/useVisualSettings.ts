import { useEffect, useState } from 'react';

const EXTENSION_ENABLED_KEY = 'local:isExtensionEnabled';
const COMPACT_PARAM_GUVENDE_KEY = 'local:isCompactParamGuvendeEnabled';
const PRICE_HEATMAP_KEY = 'local:isPriceHeatmapEnabled';
const LOCAL_PRICE_TRACKING_KEY = 'local:isLocalPriceTrackingEnabled';

export const useVisualSettings = () => {
  const [isExtensionEnabled, setIsExtensionEnabled] = useState(true);
  const [isCompactParamGuvendeEnabled, setIsCompactParamGuvendeEnabled] = useState(true);
  const [isPriceHeatmapEnabled, setIsPriceHeatmapEnabled] = useState(false);
  const [isLocalPriceTrackingEnabled, setIsLocalPriceTrackingEnabled] = useState(true);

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
    storage.getItem<boolean>(LOCAL_PRICE_TRACKING_KEY).then((val) => {
      setIsLocalPriceTrackingEnabled(val !== false);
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
    const unwatchLocalPriceTracking = storage.watch<boolean>(LOCAL_PRICE_TRACKING_KEY, (newVal) => {
      setIsLocalPriceTrackingEnabled(newVal !== false);
    });

    return () => {
      unwatchExtension();
      unwatchParamGuvende();
      unwatchPriceHeatmap();
      unwatchLocalPriceTracking();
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

  const toggleLocalPriceTracking = async () => {
    const next = !isLocalPriceTrackingEnabled;
    setIsLocalPriceTrackingEnabled(next);
    await storage.setItem(LOCAL_PRICE_TRACKING_KEY, next);
  };

  return {
    isExtensionEnabled,
    isCompactParamGuvendeEnabled,
    isPriceHeatmapEnabled,
    isLocalPriceTrackingEnabled,
    toggleExtension,
    toggleCompactParamGuvende,
    togglePriceHeatmap,
    toggleLocalPriceTracking,
  };
};
