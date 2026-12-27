import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  convertTryToTarget,
  fetchCachedFxRates,
  formatFxBadgeText,
  FX_CACHE_TTL_MS,
} from './currencyConverter';

const storageMock = vi.hoisted(() => ({
  getItem: vi.fn(),
  setItem: vi.fn(),
}));

vi.stubGlobal('storage', storageMock);

describe('currencyConverter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it('converts TRY amount and formats USD/EUR badge', () => {
    const usd = convertTryToTarget(350_000, 35);
    expect(usd).toBe(10_000);
    expect(formatFxBadgeText(usd!, 'USD')).toBe('~$10.000');
    expect(formatFxBadgeText(9_200, 'EUR')).toBe('~€9.200');
  });

  it('uses cached FX rates within 1h TTL without fetching', async () => {
    const now = 5_000_000;
    storageMock.getItem.mockResolvedValue({
      USD: 35.5,
      EUR: 38.5,
      fetchedAt: now - FX_CACHE_TTL_MS + 5000,
    });
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const res = await fetchCachedFxRates(now);
    expect(res?.USD).toBe(35.5);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
