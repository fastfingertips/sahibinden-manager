export interface MarketStatsSummary {
  count: number;
  min: number;
  max: number;
  median: number;
  trimmedMean: number;
  bargainThreshold: number;
}

/**
 * Computes Min, Median, 10%-90% Trimmed Mean, 20th-percentile Bargain threshold, and Max.
 * Returns null when fewer than 3 valid prices are provided.
 */
export const computeMarketStats = (values: number[]): MarketStatsSummary | null => {
  const valid = values.filter((v) => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  if (valid.length < 3) return null;

  const count = valid.length;
  const min = valid[0];
  const max = valid[count - 1];

  const mid = Math.floor(count / 2);
  const median = count % 2 === 1 ? valid[mid] : Math.round((valid[mid - 1] + valid[mid]) / 2);

  const trimCount = count >= 5 ? Math.floor(count * 0.1) : 0;
  const trimmedSlice = valid.slice(trimCount, count - trimCount);
  const trimmedMean = Math.round(
    trimmedSlice.reduce((sum, val) => sum + val, 0) / trimmedSlice.length,
  );

  const bargainIdx = Math.max(0, Math.min(count - 1, Math.floor((count - 1) * 0.2)));
  const bargainThreshold = valid[bargainIdx];

  return {
    count,
    min,
    max,
    median,
    trimmedMean,
    bargainThreshold,
  };
};

export const formatMarketPrice = (value: number, currency: string): string => {
  const rounded = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${rounded} ${currency}`;
};

export const getMedianDiffPercent = (value: number, median: number): number => {
  if (!Number.isFinite(value) || !Number.isFinite(median) || median <= 0) return 0;
  return Math.round(((value - median) / median) * 100);
};
