import { describe, expect, it } from 'vitest';
import { getPriceHeatmapColor, parseListingPrice } from './priceHeatmap';

describe('parseListingPrice', () => {
  it('parses Turkish Lira prices with thousands separators', () => {
    expect(parseListingPrice(' 1.250 TL')).toEqual({ value: 1250, currency: 'TL' });
    expect(parseListingPrice('30.000 TL')).toEqual({ value: 30000, currency: 'TL' });
    expect(parseListingPrice('400 TL')).toEqual({ value: 400, currency: 'TL' });
  });

  it('parses decimal prices and foreign currencies', () => {
    expect(parseListingPrice('1.250,50 TL')).toEqual({ value: 1250.5, currency: 'TL' });
    expect(parseListingPrice('500 USD')).toEqual({ value: 500, currency: 'USD' });
    expect(parseListingPrice('750 €')).toEqual({ value: 750, currency: 'EUR' });
  });

  it('returns null for empty or invalid price strings', () => {
    expect(parseListingPrice('')).toBeNull();
    expect(parseListingPrice('Fiyat Sorunuz')).toBeNull();
    expect(parseListingPrice('0 TL')).toBeNull();
  });
});

describe('getPriceHeatmapColor', () => {
  it('returns green hue for minimum and red hue for maximum', () => {
    expect(getPriceHeatmapColor(100, 100, 1000)).toMatch(/^hsl\(130,/);
    expect(getPriceHeatmapColor(1000, 100, 1000)).toMatch(/^hsl\(0,/);
    expect(getPriceHeatmapColor(550, 100, 1000)).toMatch(/^hsl\(65,/);
  });

  it('handles equal min and max safely', () => {
    expect(getPriceHeatmapColor(500, 500, 500)).toMatch(/^hsl\(130,/);
  });
});
