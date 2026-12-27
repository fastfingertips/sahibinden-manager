import {
  convertTryToTarget,
  fetchCachedFxRates,
  formatFxBadgeText,
  type FxRatesCache,
  type TargetFxCurrency,
} from '@/utils/currencyConverter';
import { parseListingPrice } from './priceHeatmap';
import { isClassicSearchView } from './utils';

const ENABLED_KEY = 'local:isCurrencyOverlayEnabled';
const TARGET_KEY = 'local:currencyOverlayTarget';
const BADGE_CLASS = 'sm-fx-badge';

let isCurrencyOverlayEnabled = false;
let targetCurrency: TargetFxCurrency = 'USD';
let cachedRates: FxRatesCache | null = null;

const clearFxBadges = (): void => {
  document.querySelectorAll(`.${BADGE_CLASS}`).forEach((el) => el.remove());
};

const renderFxOnContainer = (container: HTMLElement): void => {
  if (!cachedRates) return;

  const existing = container.querySelector<HTMLSpanElement>(`.${BADGE_CLASS}`);
  const clone = container.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll(
      '.sm-local-price-badge, .sm-market-diff-badge, .sm-unit-price-badge, .sm-fx-badge',
    )
    .forEach((b) => b.remove());

  const parsed = parseListingPrice(clone.textContent ?? '');
  if (!parsed || parsed.currency !== 'TL') {
    existing?.remove();
    return;
  }

  const rate = cachedRates[targetCurrency];
  const converted = convertTryToTarget(parsed.value, rate);
  if (!converted) {
    existing?.remove();
    return;
  }

  const badge = existing ?? document.createElement('span');
  badge.className = BADGE_CLASS;
  badge.textContent = formatFxBadgeText(converted, targetCurrency);
  badge.title = `1 ${targetCurrency} ≈ ${rate.toFixed(2)} TL`;
  if (!existing) {
    container.appendChild(badge);
  }
};

export const applyCurrencyOverlay = (): void => {
  if (!isCurrencyOverlayEnabled) {
    clearFxBadges();
    return;
  }

  if (!cachedRates) {
    void fetchCachedFxRates().then((rates) => {
      if (rates) {
        cachedRates = rates;
        applyCurrencyOverlay();
      }
    });
    return;
  }

  if (isClassicSearchView()) {
    document
      .querySelectorAll<HTMLTableCellElement>(
        '#searchResultsTable tbody tr.searchResultsItem:not(.nativeAd):not(.sm-hidden-row) td.searchResultsPriceValue',
      )
      .forEach(renderFxOnContainer);
  }

  const detailPrice = document.querySelector<HTMLElement>(
    '.classifiedInfo .classifiedInfoPrice, .classifiedInfo h3',
  );
  if (detailPrice) {
    renderFxOnContainer(detailPrice);
  }
};

export const initCurrencyOverlay = (): void => {
  void Promise.all([
    storage.getItem<boolean>(ENABLED_KEY),
    storage.getItem<TargetFxCurrency>(TARGET_KEY),
  ]).then(([enabled, target]) => {
    isCurrencyOverlayEnabled = enabled === true;
    targetCurrency = target === 'EUR' ? 'EUR' : 'USD';
    applyCurrencyOverlay();
  });

  storage.watch<boolean>(ENABLED_KEY, (newVal) => {
    isCurrencyOverlayEnabled = newVal === true;
    applyCurrencyOverlay();
  });

  storage.watch<TargetFxCurrency>(TARGET_KEY, (newVal) => {
    targetCurrency = newVal === 'EUR' ? 'EUR' : 'USD';
    applyCurrencyOverlay();
  });
};
