import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:isPriceHeatmapEnabled';
const ACTIVE_CLASS = 'sm-price-heatmap';
const HEATMAP_ATTR = 'data-sm-price-heatmap';
const HEATMAP_VAR = '--sm-price-bg';

let isPriceHeatmapEnabled = false;

export interface ParsedListingPrice {
  value: number;
  currency: string;
}

export const parseListingPrice = (rawText: string): ParsedListingPrice | null => {
  const normalized = rawText.replace(/\s+/g, ' ').trim();
  if (!normalized) return null;

  const match = normalized.match(/([\d.,]+)\s*(TL|₺|USD|\$|EUR|€|GBP|£)/i);
  if (!match) return null;

  const numPart = match[1].replace(/\./g, '').replace(',', '.');
  const value = Number.parseFloat(numPart);
  if (!Number.isFinite(value) || value <= 0) return null;

  const rawCurrency = match[2].toUpperCase();
  const currencyMap: Record<string, string> = {
    '₺': 'TL',
    $: 'USD',
    '€': 'EUR',
    '£': 'GBP',
  };

  return {
    value,
    currency: currencyMap[rawCurrency] ?? rawCurrency,
  };
};

export const getPriceHeatmapColor = (value: number, min: number, max: number): string => {
  if (max <= min) return 'hsl(130, 65%, 91%)';
  const ratio = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const hue = Math.round(130 * (1 - ratio));
  const saturation = Math.round(70 + ratio * 15);
  const lightness = Math.round(92 - ratio * 4);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

const clearPriceHeatmap = (): void => {
  document.documentElement.classList.remove(ACTIVE_CLASS);
  document
    .querySelectorAll<HTMLTableCellElement>(`td.searchResultsPriceValue[${HEATMAP_ATTR}]`)
    .forEach((cell) => {
      cell.removeAttribute(HEATMAP_ATTR);
      cell.style.removeProperty(HEATMAP_VAR);
    });
};

export const applyPriceHeatmap = (): void => {
  if (!isPriceHeatmapEnabled || !isClassicSearchView()) {
    clearPriceHeatmap();
    return;
  }

  document.documentElement.classList.add(ACTIVE_CLASS);

  const rows = document.querySelectorAll<HTMLTableRowElement>(
    '#searchResultsTable tr.searchResultsItem, table.searchResultsTable tr.searchResultsItem',
  );

  const entries: Array<{ cell: HTMLTableCellElement; parsed: ParsedListingPrice }> = [];
  const currencyCounts = new Map<string, number>();

  rows.forEach((row) => {
    const cell = row.querySelector<HTMLTableCellElement>('td.searchResultsPriceValue');
    if (
      row.classList.contains('nativeAd') ||
      row.classList.contains('classicNativeAd') ||
      row.classList.contains('sm-excluded-keyword-listing') ||
      row.classList.contains('sm-excluded-category-listing') ||
      row.classList.contains('sm-refurbished-ignored') ||
      row.style.display === 'none' ||
      row.hidden ||
      row.offsetParent === null
    ) {
      if (cell) {
        cell.removeAttribute(HEATMAP_ATTR);
        cell.style.removeProperty(HEATMAP_VAR);
      }
      return;
    }

    if (!cell) return;

    const priceEl = cell.querySelector<HTMLElement>('.classified-price-container span, span');
    const text = (priceEl?.textContent || cell.textContent || '').trim();
    const parsed = parseListingPrice(text);
    if (!parsed) {
      cell.removeAttribute(HEATMAP_ATTR);
      cell.style.removeProperty(HEATMAP_VAR);
      return;
    }

    entries.push({ cell, parsed });
    currencyCounts.set(parsed.currency, (currencyCounts.get(parsed.currency) ?? 0) + 1);
  });

  if (entries.length < 2) {
    entries.forEach(({ cell }) => {
      cell.removeAttribute(HEATMAP_ATTR);
      cell.style.removeProperty(HEATMAP_VAR);
    });
    return;
  }

  let dominantCurrency = entries[0].parsed.currency;
  let maxCurrencyCount = 0;
  currencyCounts.forEach((count, currency) => {
    if (count > maxCurrencyCount) {
      maxCurrencyCount = count;
      dominantCurrency = currency;
    }
  });

  const matchingEntries = entries.filter((entry) => entry.parsed.currency === dominantCurrency);
  if (matchingEntries.length < 2) {
    entries.forEach(({ cell }) => {
      cell.removeAttribute(HEATMAP_ATTR);
      cell.style.removeProperty(HEATMAP_VAR);
    });
    return;
  }

  let min = Infinity;
  let max = -Infinity;
  matchingEntries.forEach(({ parsed }) => {
    if (parsed.value < min) min = parsed.value;
    if (parsed.value > max) max = parsed.value;
  });

  if (max <= min) {
    entries.forEach(({ cell }) => {
      cell.removeAttribute(HEATMAP_ATTR);
      cell.style.removeProperty(HEATMAP_VAR);
    });
    return;
  }

  entries.forEach(({ cell, parsed }) => {
    if (parsed.currency !== dominantCurrency) {
      cell.removeAttribute(HEATMAP_ATTR);
      cell.style.removeProperty(HEATMAP_VAR);
      return;
    }

    const bg = getPriceHeatmapColor(parsed.value, min, max);
    cell.setAttribute(HEATMAP_ATTR, '1');
    cell.style.setProperty(HEATMAP_VAR, bg);
  });
};

export const initPriceHeatmap = (): void => {
  storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isPriceHeatmapEnabled = val === true;
    applyPriceHeatmap();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isPriceHeatmapEnabled = newVal === true;
    applyPriceHeatmap();
  });
};
