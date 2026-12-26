import { computeMarketStats, formatMarketPrice, getMedianDiffPercent } from '@/utils/marketStats';
import { parseListingPrice } from './priceHeatmap';
import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:isMarketStatsEnabled';
const BAR_CLASS = 'sm-market-stats-bar';
const DIFF_CLASS = 'sm-market-diff-badge';

let isMarketStatsEnabled = true;

interface RowPriceEntry {
  row: HTMLTableRowElement;
  priceCell: HTMLTableCellElement;
  value: number;
  currency: string;
}

const clearMarketStats = (): void => {
  document.querySelectorAll(`.${BAR_CLASS}`).forEach((el) => el.remove());
  document.querySelectorAll(`.${DIFF_CLASS}`).forEach((el) => el.remove());
};

const collectVisibleRowPrices = (): {
  dominantCurrency: string;
  entries: RowPriceEntry[];
} | null => {
  const rows = Array.from(
    document.querySelectorAll<HTMLTableRowElement>(
      '#searchResultsTable tbody tr.searchResultsItem:not(.nativeAd):not(.sm-hidden-row)',
    ),
  );

  const byCurrency = new Map<string, RowPriceEntry[]>();
  for (const row of rows) {
    if (row.style.display === 'none' || row.classList.contains('sm-hidden')) continue;
    const priceCell = row.querySelector<HTMLTableCellElement>('td.searchResultsPriceValue');
    if (!priceCell) continue;

    // Clone text without our own injected badges so price parsing stays pure
    const clone = priceCell.cloneNode(true) as HTMLElement;
    clone
      .querySelectorAll('.sm-local-price-badge, .sm-market-diff-badge')
      .forEach((b) => b.remove());
    const parsed = parseListingPrice(clone.textContent ?? '');
    if (!parsed) continue;

    const list = byCurrency.get(parsed.currency) ?? [];
    list.push({ row, priceCell, value: parsed.value, currency: parsed.currency });
    byCurrency.set(parsed.currency, list);
  }

  let dominantCurrency = '';
  let dominantEntries: RowPriceEntry[] = [];
  for (const [currency, list] of byCurrency.entries()) {
    if (list.length > dominantEntries.length) {
      dominantCurrency = currency;
      dominantEntries = list;
    }
  }

  if (dominantEntries.length < 3) return null;
  return { dominantCurrency, entries: dominantEntries };
};

const createMetricEl = (label: string, valueText: string, variantClass = ''): HTMLSpanElement => {
  const item = document.createElement('span');
  item.className = 'sm-market-stat-item';

  const lbl = document.createElement('span');
  lbl.className = 'sm-market-stat-label';
  lbl.textContent = label;

  const val = document.createElement('span');
  val.className = `sm-market-stat-val${variantClass ? ` ${variantClass}` : ''}`;
  val.textContent = valueText;

  item.append(lbl, val);
  return item;
};

export const applyMarketStatsBar = (): void => {
  if (!isMarketStatsEnabled || !isClassicSearchView()) {
    clearMarketStats();
    return;
  }

  const table = document.querySelector<HTMLTableElement>('#searchResultsTable');
  if (!table || !table.parentElement) {
    clearMarketStats();
    return;
  }

  const collected = collectVisibleRowPrices();
  if (!collected) {
    clearMarketStats();
    return;
  }

  const { dominantCurrency, entries } = collected;
  const stats = computeMarketStats(entries.map((e) => e.value));
  if (!stats) {
    clearMarketStats();
    return;
  }

  // Render or update summary bar above #searchResultsTable
  let bar = table.parentElement.querySelector<HTMLDivElement>(`.${BAR_CLASS}`);
  if (!bar) {
    bar = document.createElement('div');
    bar.className = BAR_CLASS;
    table.parentElement.insertBefore(bar, table);
  }
  bar.replaceChildren();

  const metrics = document.createElement('div');
  metrics.className = 'sm-market-stats-metrics';
  metrics.append(
    createMetricEl('İlan:', `${stats.count}`),
    createMetricEl('Min:', formatMarketPrice(stats.min, dominantCurrency)),
    createMetricEl('Medyan:', formatMarketPrice(stats.median, dominantCurrency), 'is-median'),
    createMetricEl('Ort. (%10–90):', formatMarketPrice(stats.trimmedMean, dominantCurrency)),
    createMetricEl(
      'Kelepir ≤:',
      formatMarketPrice(stats.bargainThreshold, dominantCurrency),
      'is-bargain',
    ),
    createMetricEl('Maks:', formatMarketPrice(stats.max, dominantCurrency)),
  );

  const cheapestEntry = entries.reduce((best, cur) => (cur.value < best.value ? cur : best));
  const jumpBtn = document.createElement('button');
  jumpBtn.type = 'button';
  jumpBtn.className = 'sm-market-jump-btn';
  jumpBtn.textContent = 'En Ucuza Git';
  jumpBtn.title = `Sayfadaki en ucuz ilana kaydır (${formatMarketPrice(cheapestEntry.value, dominantCurrency)})`;
  jumpBtn.addEventListener('click', () => {
    cheapestEntry.row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  bar.append(metrics, jumpBtn);

  // Render per-row % vs median badges for bargain or noticeably high listings
  for (const entry of entries) {
    const existing = entry.priceCell.querySelector<HTMLSpanElement>(`.${DIFF_CLASS}`);
    const diff = getMedianDiffPercent(entry.value, stats.median);

    if (entry.value <= stats.bargainThreshold && diff < 0) {
      const badge = existing ?? document.createElement('span');
      badge.className = `${DIFF_CLASS} is-bargain`;
      badge.textContent = `${diff}%`;
      badge.title = `Medyan fiyata (${formatMarketPrice(stats.median, dominantCurrency)}) göre %${Math.abs(diff)} daha uygun`;
      if (!existing) entry.priceCell.appendChild(badge);
    } else if (diff >= 20) {
      const badge = existing ?? document.createElement('span');
      badge.className = `${DIFF_CLASS} is-high`;
      badge.textContent = `+${diff}%`;
      badge.title = `Medyan fiyata (${formatMarketPrice(stats.median, dominantCurrency)}) göre %${diff} daha yüksek`;
      if (!existing) entry.priceCell.appendChild(badge);
    } else {
      existing?.remove();
    }
  }
};

export const initMarketStatsBar = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isMarketStatsEnabled = val !== false;
    applyMarketStatsBar();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isMarketStatsEnabled = newVal !== false;
    applyMarketStatsBar();
  });
};
