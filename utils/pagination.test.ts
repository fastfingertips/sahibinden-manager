import { describe, expect, it } from 'vitest';
import {
  buildPageUrl,
  computeMaxReachablePage,
  detectPageSize,
  parseTotalPagesFromText,
} from './pagination';

describe('utils/pagination', () => {
  it('parses Turkish total pages text with thousand separators', () => {
    expect(parseTotalPagesFromText('Toplam 636 sayfa içerisinde 1. sayfayı görmektesiniz.')).toBe(
      636,
    );
    expect(parseTotalPagesFromText('Toplam 1.589 sayfa içerisinde 1. sayfayı görmektesiniz.')).toBe(
      1589,
    );
    expect(parseTotalPagesFromText('')).toBe(1);
  });

  it('detects pageSize from URL or row count', () => {
    expect(detectPageSize('https://www.sahibinden.com/vasita?pagingSize=50', 50)).toBe(50);
    expect(detectPageSize('https://www.sahibinden.com/vasita?pagingSize=100', 20)).toBe(20);
    expect(detectPageSize('https://www.sahibinden.com/vasita', 48)).toBe(50);
  });

  it('caps reachable pages at Sahibinden offset limit', () => {
    expect(computeMaxReachablePage(636, 50)).toBe(20);
    expect(computeMaxReachablePage(7, 50)).toBe(7);
    expect(computeMaxReachablePage(1589, 20)).toBe(48);
  });

  it('builds page URLs preserving filters and updating pagingOffset', () => {
    const base =
      'https://www.sahibinden.com/ikinci-el-ve-sifir-alisveris/samsun?pagingSize=50&query_text_mf=samsun';
    expect(buildPageUrl(base, 2, 50)).toBe(
      'https://www.sahibinden.com/ikinci-el-ve-sifir-alisveris/samsun?pagingSize=50&query_text_mf=samsun&pagingOffset=50',
    );
    expect(buildPageUrl(base, 1, 50)).toBe(
      'https://www.sahibinden.com/ikinci-el-ve-sifir-alisveris/samsun?pagingSize=50&query_text_mf=samsun',
    );
  });
});
