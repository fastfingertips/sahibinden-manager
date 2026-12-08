import { describe, expect, it } from 'vitest';
import {
  matchesExcludeKeywords,
  mergeExcludeKeywords,
  parseExcludeKeywords,
} from './keywordExclude';

describe('entrypoints/content/keywordExclude helpers', () => {
  it('parses, trims, lowercases (Turkish), and deduplicates keywords', () => {
    expect(parseExcludeKeywords(' Hasarlı, TAKAS , hasarlı,  , Ağır Kayıt ')).toEqual([
      'hasarlı',
      'takas',
      'ağır kayıt',
    ]);
  });

  it('merges new keywords without duplicating existing ones', () => {
    expect(mergeExcludeKeywords(['hasarlı', 'takas'], 'TAKAS, boyalı, değişen')).toEqual([
      'hasarlı',
      'takas',
      'boyalı',
      'değişen',
    ]);
  });

  it('matches listing text against excluded keywords case-insensitively', () => {
    const keywords = ['ağır hasar', 'takas'];
    expect(matchesExcludeKeywords('2020 Model Ağır Hasar Kayıtlı Araç', keywords)).toBe(true);
    expect(matchesExcludeKeywords('Sadece Nakit Temiz İlan', keywords)).toBe(false);
    expect(matchesExcludeKeywords('Herhangi bir ilan', [])).toBe(false);
  });
});
