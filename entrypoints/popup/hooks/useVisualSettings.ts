import { useEffect, useState } from 'react';

const COMPACT_PARAM_GUVENDE_KEY = 'local:isCompactParamGuvendeEnabled';
const PRICE_HEATMAP_KEY = 'local:isPriceHeatmapEnabled';

export const useVisualSettings = () => {
  const [isCompactParamGuvendeEnabled, setIsCompactParamGuvendeEnabled] = useState(true);
  const [isPriceHeatmapEnabled, setIsPriceHeatmapEnabled] = useState(false);

  useEffect(() => {
    storage.getItem<boolean>(COMPACT_PARAM_GUVENDE_KEY).then((val) => {
      setIsCompactParamGuvendeEnabled(val !== false);
    });
    storage.getItem<boolean>(PRICE_HEATMAP_KEY).then((val) => {
      setIsPriceHeatmapEnabled(val === true);
    });

    const unwatchParamGuvende = storage.watch<boolean>(COMPACT_PARAM_GUVENDE_KEY, (newVal) => {
      setIsCompactParamGuvendeEnabled(newVal !== false);
    });
    const unwatchPriceHeatmap = storage.watch<boolean>(PRICE_HEATMAP_KEY, (newVal) => {
      setIsPriceHeatmapEnabled(newVal === true);
    });

    return () => {
      unwatchParamGuvende();
      unwatchPriceHeatmap();
    };
  }, []);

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

  return {
    isCompactParamGuvendeEnabled,
    isPriceHeatmapEnabled,
    toggleCompactParamGuvende,
    togglePriceHeatmap,
  };
};
