import { describe, expect, it } from 'vitest';
import {
  getPriceChangeBadgeInfo,
  pruneLocalPriceStore,
  upsertLocalPriceRecord,
  type LocalPriceStore,
} from './localPriceHistory';

describe('localPriceHistory', () => {
  it('avoids duplicate writes when price and currency are unchanged', () => {
    const step1 = upsertLocalPriceRecord({}, '100', 1_500_000, 'TL', 1000);
    expect(step1.changed).toBe(true);
    expect(getPriceChangeBadgeInfo(step1.store['100'])).toBeNull();

    const step2 = upsertLocalPriceRecord(step1.store, '100', 1_500_000, 'TL', 2000);
    expect(step2.changed).toBe(false);
    expect(step2.store).toBe(step1.store);
  });

  it('detects price drops, increases, and frequent price manipulation', () => {
    let store: LocalPriceStore = {};
    store = upsertLocalPriceRecord(store, '200', 1_000_000, 'TL', 1000).store;
    store = upsertLocalPriceRecord(store, '200', 900_000, 'TL', 2000).store;

    const dropBadge = getPriceChangeBadgeInfo(store['200']);
    expect(dropBadge?.direction).toBe('down');
    expect(dropBadge?.label).toBe('▼ %10');
    expect(dropBadge?.isFrequentManip).toBe(false);

    store = upsertLocalPriceRecord(store, '200', 950_000, 'TL', 3000).store;
    store = upsertLocalPriceRecord(store, '200', 920_000, 'TL', 4000).store;
    const manipBadge = getPriceChangeBadgeInfo(store['200']);
    expect(manipBadge?.direction).toBe('down');
    expect(manipBadge?.isFrequentManip).toBe(true);
    expect(manipBadge?.tooltip).toContain('Sık fiyat değişimi (3 kez)');
  });

  it('resets baseline cleanly when currency changes', () => {
    let store: LocalPriceStore = {};
    store = upsertLocalPriceRecord(store, '300', 1_000_000, 'TL', 1000).store;
    store = upsertLocalPriceRecord(store, '300', 30_000, 'USD', 2000).store;
    expect(store['300'].changes).toBe(0);
    expect(getPriceChangeBadgeInfo(store['300'])).toBeNull();
  });

  it('prunes oldest unchanged records when exceeding cap', () => {
    let store: LocalPriceStore = {};
    store = upsertLocalPriceRecord(store, 'old', 100, 'TL', 10).store;
    store = upsertLocalPriceRecord(store, 'changed', 100, 'TL', 5).store;
    store = upsertLocalPriceRecord(store, 'changed', 90, 'TL', 6).store;
    store = upsertLocalPriceRecord(store, 'new', 200, 'TL', 20).store;

    const pruned = pruneLocalPriceStore(store, 2);
    expect(Object.keys(pruned)).toHaveLength(2);
    expect(pruned['changed']).toBeDefined();
    expect(pruned['new']).toBeDefined();
    expect(pruned['old']).toBeUndefined();
  });
});
