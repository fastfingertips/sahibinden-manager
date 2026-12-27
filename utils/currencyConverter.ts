export type TargetFxCurrency = 'USD' | 'EUR';

export interface FxRatesCache {
  USD: number;
  EUR: number;
  fetchedAt: number;
}

export const FX_CACHE_KEY = 'local:fx-rates-cache';
export const FX_CACHE_TTL_MS = 60 * 60 * 1000;
export const FX_API_URL = 'https://open.er-api.com/v6/latest/USD';

export const convertTryToTarget = (tryAmount: number, rate: number): number | null => {
  if (!Number.isFinite(tryAmount) || tryAmount <= 0 || !Number.isFinite(rate) || rate <= 0) {
    return null;
  }
  return Math.round(tryAmount / rate);
};

export const formatFxBadgeText = (amount: number, currency: TargetFxCurrency): string => {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const symbol = currency === 'USD' ? '$' : '€';
  return `~${symbol}${formatted}`;
};

export const fetchCachedFxRates = async (now = Date.now()): Promise<FxRatesCache | null> => {
  try {
    const cached = await storage.getItem<FxRatesCache>(FX_CACHE_KEY);
    if (
      cached &&
      typeof cached.USD === 'number' &&
      typeof cached.EUR === 'number' &&
      typeof cached.fetchedAt === 'number' &&
      now - cached.fetchedAt < FX_CACHE_TTL_MS
    ) {
      return cached;
    }
  } catch {
    // Ignore storage read failure
  }

  try {
    const res = await fetch(FX_API_URL);
    if (!res.ok) return null;
    const data = (await res.json()) as { rates?: Record<string, number> };
    const usdToTry = data.rates?.TRY;
    const usdToEur = data.rates?.EUR;
    if (
      typeof usdToTry !== 'number' ||
      typeof usdToEur !== 'number' ||
      usdToTry <= 0 ||
      usdToEur <= 0
    ) {
      return null;
    }

    const payload: FxRatesCache = {
      USD: usdToTry,
      EUR: usdToTry / usdToEur,
      fetchedAt: now,
    };

    try {
      await storage.setItem(FX_CACHE_KEY, payload);
    } catch {
      // Ignore cache write error
    }
    return payload;
  } catch {
    return null;
  }
};
