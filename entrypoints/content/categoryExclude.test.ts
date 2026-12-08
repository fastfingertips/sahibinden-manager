import { describe, expect, it } from 'vitest';
import {
  extractCategorySlugFromHref,
  matchesExcludedCategories,
  mergeExcludedCategories,
  parseExcludeCategoryInput,
  toTurkishSlug,
} from './categoryExclude';

describe('entrypoints/content/categoryExclude helpers', () => {
  it('converts Turkish category names to normalized ASCII slugs', () => {
    expect(toTurkishSlug('Kişisel Bakım & Kozmetik')).toBe('kisisel-bakim-kozmetik');
    expect(toTurkishSlug('Yedek Parça, Aksesuar')).toBe('yedek-parca-aksesuar');
  });

  it('extracts category slug from sidebar href', () => {
    expect(
      extractCategorySlugFromHref('/ikinci-el-ve-sifir-alisveris-kisisel-bakim-kozmetik/samsun'),
    ).toBe('ikinci-el-ve-sifir-alisveris-kisisel-bakim-kozmetik');
  });

  it('parses and merges category exclusions without duplicates', () => {
    const parsed = parseExcludeCategoryInput('Yedek Parça, Kozmetik, yedek parça');
    expect(parsed).toEqual([
      { label: 'Yedek Parça', slug: 'yedek-parca' },
      { label: 'Kozmetik', slug: 'kozmetik' },
    ]);

    expect(
      mergeExcludedCategories(parsed, [
        { label: 'Kozmetik', slug: 'kozmetik' },
        { label: 'Giyim', slug: 'giyim' },
      ]),
    ).toHaveLength(3);
  });

  it('matches listing href slug and text against excluded categories', () => {
    const excluded = [{ label: 'Kişisel Bakım & Kozmetik', slug: 'kisisel-bakim-kozmetik' }];
    expect(
      matchesExcludedCategories(
        '/ilan/ikinci-el-ve-sifir-alisveris-kisisel-bakim-kozmetik-parfum-123/detay',
        'Parfüm',
        excluded,
      ),
    ).toBe(true);
    expect(
      matchesExcludedCategories(
        '/ilan/ikinci-el-ve-sifir-alisveris-bilgisayar-laptop-456/detay',
        'Laptop',
        excluded,
      ),
    ).toBe(false);
  });
});
