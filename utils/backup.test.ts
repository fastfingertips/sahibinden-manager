import { describe, expect, it } from 'vitest';
import {
  BACKUP_SETTING_KEYS,
  mergeBackupData,
  mergeExcludedCategories,
  mergeExcludedKeywords,
  mergeTimestampedRecords,
  mergeViewedListings,
  parseBackupJson,
  type BackupDataPayload,
} from './backup';

describe('utils/backup', () => {
  it('merges viewed listings keeping earliest firstVisitedAt and latest lastVisitedAt', () => {
    const current = {
      '101': {
        id: '101',
        title: 'İlan #101',
        url: 'https://www.sahibinden.com/ilan/101/detay',
        firstVisitedAt: 2000,
        lastVisitedAt: 3000,
        visitedAt: 3000,
        visitCount: 2,
      },
    };
    const incoming = {
      '101': {
        id: '101',
        title: 'Temiz Telefon',
        url: 'https://www.sahibinden.com/ilan/101/detay',
        firstVisitedAt: 1000,
        lastVisitedAt: 4000,
        visitedAt: 4000,
        visitCount: 3,
      },
      '202': 5000,
    };

    const { merged, added } = mergeViewedListings(current, incoming);
    expect(added).toBe(1);
    expect(merged['101']).toMatchObject({
      title: 'Temiz Telefon',
      firstVisitedAt: 1000,
      lastVisitedAt: 4000,
      visitCount: 3,
    });
    expect(merged['202']).toMatchObject({
      id: '202',
      firstVisitedAt: 5000,
      lastVisitedAt: 5000,
    });
  });

  it('merges timestamped records by latest updatedAt and earliest createdAt', () => {
    const current = {
      '11': { adId: '11', text: 'Eski not', createdAt: 100, updatedAt: 200 },
    };
    const incoming = {
      '11': { adId: '11', text: 'Yeni not', createdAt: 150, updatedAt: 500 },
      '22': { adId: '22', text: 'Diğer not', createdAt: 300, updatedAt: 300 },
    };

    const { merged, added } = mergeTimestampedRecords(current, incoming);
    expect(added).toBe(1);
    expect(merged['11']).toMatchObject({ text: 'Yeni not', createdAt: 100, updatedAt: 500 });
    expect(merged['22']).toMatchObject({ text: 'Diğer not' });
  });

  it('deduplicates excluded keywords case-insensitively and categories by slug', () => {
    expect(mergeExcludedKeywords(['Takas', 'Hasarlı'], ['takas', 'kırık'])).toEqual([
      'Takas',
      'Hasarlı',
      'kırık',
    ]);
    expect(
      mergeExcludedCategories(
        [{ label: 'Cep Telefonu', slug: 'cep-telefonu' }],
        [
          { label: 'Cep Telefonu', slug: 'cep-telefonu' },
          { label: 'Tablet', slug: 'tablet' },
        ],
      ),
    ).toEqual([
      { label: 'Cep Telefonu', slug: 'cep-telefonu' },
      { label: 'Tablet', slug: 'tablet' },
    ]);
  });

  it('parses valid backup json and rejects invalid files', () => {
    const emptyPayload: BackupDataPayload = {
      viewedListings: { '1': 1000 },
      listingNotes: {},
      eliminatedListings: {},
      listingComments: {},
      ignoredRefurbishedIds: {},
      excludedKeywords: ['takas'],
      excludedCategories: [],
    };
    const raw = JSON.stringify({
      schemaVersion: 1,
      app: 'sahibinden-manager',
      appVersion: '1.1.30',
      exportedAt: 12345,
      data: emptyPayload,
      settings: {},
    });

    const parsed = parseBackupJson(raw);
    expect(parsed.data.excludedKeywords).toEqual(['takas']);
    expect(parsed.data.filteredAdsCount).toBe(0);
    expect(parsed.data.filteredRefurbishedCount).toBe(0);

    const { summary } = mergeBackupData(emptyPayload, emptyPayload);
    expect(summary.viewedTotal).toBe(1);
    expect(summary.viewedAdded).toBe(0);

    expect(() => parseBackupJson('not json')).toThrow();
    expect(() => parseBackupJson('{"app":"other","data":{}}')).toThrow();
  });

  it('merges filtered ad and yepy counters via max and includes hidden columns key', () => {
    const first: BackupDataPayload = {
      viewedListings: {},
      listingNotes: {},
      eliminatedListings: {},
      listingComments: {},
      ignoredRefurbishedIds: { '55': true },
      excludedKeywords: [],
      excludedCategories: [],
      filteredAdsCount: 3989,
      filteredRefurbishedCount: 62,
    };
    const second: BackupDataPayload = {
      viewedListings: {},
      listingNotes: {},
      eliminatedListings: {},
      listingComments: {},
      ignoredRefurbishedIds: { '66': true },
      excludedKeywords: [],
      excludedCategories: [],
      filteredAdsCount: 2233,
      filteredRefurbishedCount: 347,
    };

    const { merged, summary } = mergeBackupData(first, second);
    expect(merged.filteredAdsCount).toBe(3989);
    expect(merged.filteredRefurbishedCount).toBe(347);
    expect(summary.filteredAdsCount).toBe(3989);
    expect(summary.filteredRefurbishedCount).toBe(347);
    expect(merged.ignoredRefurbishedIds).toEqual({ '55': true, '66': true });
    expect(BACKUP_SETTING_KEYS).toContain('local:hidden-search-columns');
  });
});
