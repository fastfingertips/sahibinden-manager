import { describe, it, expect } from 'vitest';
import { computeMarketStats, formatMarketPrice, getMedianDiffPercent } from './marketStats';

describe('marketStats', () => {
  it('returns null for fewer than 3 valid values', () => {
    expect(computeMarketStats([])).toBeNull();
    expect(computeMarketStats([100, 200])).toBeNull();
    expect(computeMarketStats([100, -5, 0, Number.NaN])).toBeNull();
  });

  it('computes median, 10%-90% trimmed mean, and 20th-percentile bargain threshold', () => {
    // 10 prices with an extreme high outlier (10_000_000)
    const prices = [
      500_000, 600_000, 700_000, 750_000, 800_000, 850_000, 900_000, 950_000, 1_000_000, 10_000_000,
    ];
    const stats = computeMarketStats(prices);
    expect(stats).not.toBeNull();
    expect(stats!.count).toBe(10);
    expect(stats!.min).toBe(500_000);
    expect(stats!.max).toBe(10_000_000);
    expect(stats!.median).toBe(825_000);
    // Trimmed slice excludes 500_000 and 10_000_000 -> mean of middle 8 is 818_750
    expect(stats!.trimmedMean).toBe(818_750);
    expect(stats!.bargainThreshold).toBe(600_000);
  });

  it('formats prices with Turkish thousand separators', () => {
    expect(formatMarketPrice(1250000, 'TL')).toBe('1.250.000 TL');
    expect(formatMarketPrice(42500, 'USD')).toBe('42.500 USD');
  });

  it('computes signed median percentage diff', () => {
    expect(getMedianDiffPercent(880_000, 1_000_000)).toBe(-12);
    expect(getMedianDiffPercent(1_150_000, 1_000_000)).toBe(15);
    expect(getMedianDiffPercent(1_000_000, 1_000_000)).toBe(0);
  });
});
