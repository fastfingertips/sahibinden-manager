import { describe, it, expect } from 'vitest';
import { extractSellerKeyFromUrl, isSellerBlocked, normalizeSellerName } from './sellerBlacklist';

describe('sellerBlacklist', () => {
  it('extracts store subdomain or slug keys from sahibinden URLs', () => {
    expect(extractSellerKeyFromUrl('https://ornekauto.sahibinden.com/')).toBe('store:ornekauto');
    expect(extractSellerKeyFromUrl('https://www.sahibinden.com/ilan/123')).toBeNull();
    expect(extractSellerKeyFromUrl('https://www.sahibinden.com/magaza/abc-emlak')).toBe(
      'slug:abc-emlak',
    );
  });

  it('matches blocked sellers by key or normalized name', () => {
    const store = {
      'store:ornekauto': { key: 'store:ornekauto', name: 'Örnek Auto', blockedAt: 1000 },
      [`name:${normalizeSellerName('Ahmet Yılmaz')}`]: {
        key: `name:${normalizeSellerName('Ahmet Yılmaz')}`,
        name: 'Ahmet Yılmaz',
        blockedAt: 2000,
      },
    };
    expect(isSellerBlocked(store, ['store:ornekauto'])).toBe(true);
    expect(isSellerBlocked(store, ['ahmet yılmaz'])).toBe(true);
    expect(isSellerBlocked(store, ['store:baska'])).toBe(false);
  });
});
