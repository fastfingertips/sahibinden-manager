import { describe, it, expect } from 'vitest';
import {
  buildCompareSpecRows,
  MAX_COMPARE_ITEMS,
  toggleCompareListing,
  type CompareListingItem,
} from './compareListings';

const makeItem = (id: string, price: string, km: string): CompareListingItem => ({
  id,
  title: `İlan ${id}`,
  url: `https://www.sahibinden.com/ilan/${id}`,
  price,
  location: 'İstanbul',
  specs: { KM: km, Yakıt: 'Benzin' },
  addedAt: 1000,
});

describe('compareListings', () => {
  it('toggles items and caps list at MAX_COMPARE_ITEMS (5)', () => {
    let list: CompareListingItem[] = [];
    for (let i = 1; i <= 6; i += 1) {
      list = toggleCompareListing(list, makeItem(String(i), `${i}00.000 TL`, `${i}0.000`));
    }
    expect(list).toHaveLength(MAX_COMPARE_ITEMS);
    expect(list[0].id).toBe('2');

    list = toggleCompareListing(list, makeItem('2', '200.000 TL', '20.000'));
    expect(list.some((x) => x.id === '2')).toBe(false);
  });

  it('builds spec rows and filters by onlyDifferences', () => {
    const items = [makeItem('1', '900.000 TL', '50.000'), makeItem('2', '950.000 TL', '40.000')];
    const allRows = buildCompareSpecRows(items, false);
    expect(allRows.find((r) => r.label === 'Yakıt')?.isDifferent).toBe(false);
    expect(allRows.find((r) => r.label === 'KM')?.isDifferent).toBe(true);

    const diffOnly = buildCompareSpecRows(items, true);
    expect(diffOnly.map((r) => r.label)).toEqual(['Fiyat', 'KM']);
  });
});
