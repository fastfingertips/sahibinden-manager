import {
  getPriceChangeBadgeInfo,
  pruneLocalPriceStore,
  upsertLocalPriceRecord,
  type LocalPriceStore,
} from '@/utils/localPriceHistory';
import { parseListingPrice } from './priceHeatmap';
import { extractClassifiedId } from './tracker';

const ENABLED_KEY = 'local:isLocalPriceTrackingEnabled';
const STORE_KEY = 'local:price-history';

let isTrackingEnabled = true;
let cachedPriceStore: LocalPriceStore = {};
let isStoreLoaded = false;

const renderPriceBadge = (
  container: HTMLElement,
  selector: string,
  extraClass: string,
  adId: string,
) => {
  const existing = container.querySelector<HTMLSpanElement>(`.${selector}`);
  const info = getPriceChangeBadgeInfo(cachedPriceStore[adId]);
  if (!info) {
    existing?.remove();
    return;
  }

  const badge = existing ?? document.createElement('span');
  badge.className = `${selector} ${extraClass} ${info.direction === 'down' ? 'is-down' : 'is-up'}${info.isFrequentManip ? ' is-manip' : ''}`;
  badge.textContent = info.label;
  badge.title = info.tooltip;
  if (!existing) {
    container.appendChild(badge);
  }
};

const clearAllPriceBadges = () => {
  document.querySelectorAll('.sm-local-price-badge').forEach((el) => el.remove());
};

const getCleanPriceText = (el: HTMLElement): string => {
  const badge = el.querySelector('.sm-local-price-badge');
  const fullText = el.textContent || '';
  if (!badge || !badge.textContent) return fullText;
  return fullText.replace(badge.textContent, '');
};

const extractRowId = (row: Element): string | null => {
  let id = row.getAttribute('data-id') || row.getAttribute('data-classified-id');
  if (!id && row.id) {
    const m = row.id.match(/\d{7,14}/);
    if (m) id = m[0];
  }
  if (!id) {
    const link = row.querySelector<HTMLAnchorElement>('a[href*="/ilan/"]');
    const m = link?.href.match(/(\d{7,14})(?:\/detay|\/|$|\?)/);
    if (m) id = m[1];
  }
  return id;
};

export const applyLocalPriceTracking = () => {
  if (!isTrackingEnabled) {
    clearAllPriceBadges();
    return;
  }
  if (!isStoreLoaded) return;

  let nextStore = cachedPriceStore;
  let dirty = false;
  const now = Date.now();

  // 1. Klasik Arama Tablosu
  const rows = document.querySelectorAll<HTMLTableRowElement>(
    '#searchResultsTable tr.searchResultsItem, table.searchResultsTable tr.searchResultsItem',
  );
  rows.forEach((row) => {
    if (
      row.classList.contains('nativeAd') ||
      row.classList.contains('classicNativeAd') ||
      row.classList.contains('sm-refurbished-row')
    ) {
      return;
    }
    const id = extractRowId(row);
    const priceCell = row.querySelector<HTMLTableCellElement>('td.searchResultsPriceValue');
    if (!id || !priceCell) return;

    const parsed = parseListingPrice(getCleanPriceText(priceCell));
    if (parsed) {
      const res = upsertLocalPriceRecord(nextStore, id, parsed.value, parsed.currency, now);
      if (res.changed) {
        nextStore = res.store;
        dirty = true;
      }
    }

    cachedPriceStore = nextStore;
    const priceTarget = priceCell.querySelector<HTMLElement>('div, span') ?? priceCell;
    renderPriceBadge(priceTarget, 'sm-local-price-badge', '', id);
  });

  // 2. Galeri Görünümü
  const galleryItems = document.querySelectorAll<HTMLTableCellElement>(
    '#searchResultsGallery td.searchResultsGalleryItem, table.searchResultsGallery td.searchResultsGalleryItem',
  );
  galleryItems.forEach((cell) => {
    const id = extractRowId(cell);
    const priceEl = cell.querySelector<HTMLElement>(
      '.searchResultsGalleryPriceValue, .classifiedPriceValue',
    );
    if (!id || !priceEl) return;

    const parsed = parseListingPrice(getCleanPriceText(priceEl));
    if (parsed) {
      const res = upsertLocalPriceRecord(nextStore, id, parsed.value, parsed.currency, now);
      if (res.changed) {
        nextStore = res.store;
        dirty = true;
      }
    }

    cachedPriceStore = nextStore;
    renderPriceBadge(priceEl, 'sm-local-price-badge', '', id);
  });

  // 3. İlan Detay Sayfası
  const detailId = extractClassifiedId();
  const detailPriceHeading = document.querySelector<HTMLElement>('.classifiedInfo h3');
  if (detailId && detailPriceHeading) {
    const parsed = parseListingPrice(getCleanPriceText(detailPriceHeading));
    if (parsed) {
      const res = upsertLocalPriceRecord(nextStore, detailId, parsed.value, parsed.currency, now);
      if (res.changed) {
        nextStore = res.store;
        dirty = true;
      }
    }
    cachedPriceStore = nextStore;
    renderPriceBadge(detailPriceHeading, 'sm-local-price-badge', 'sm-detail-price-badge', detailId);
  }

  if (dirty) {
    cachedPriceStore = pruneLocalPriceStore(nextStore);
    void storage.setItem(STORE_KEY, cachedPriceStore);
  }
};

export const initLocalPriceTracking = async () => {
  const [enabled, stored] = await Promise.all([
    storage.getItem<boolean>(ENABLED_KEY),
    storage.getItem<LocalPriceStore>(STORE_KEY),
  ]);

  isTrackingEnabled = enabled !== false;
  cachedPriceStore = stored && typeof stored === 'object' ? stored : {};
  isStoreLoaded = true;

  storage.watch<boolean>(ENABLED_KEY, (val) => {
    isTrackingEnabled = val !== false;
    applyLocalPriceTracking();
  });

  storage.watch<LocalPriceStore>(STORE_KEY, (val) => {
    cachedPriceStore = val && typeof val === 'object' ? val : {};
    applyLocalPriceTracking();
  });

  applyLocalPriceTracking();
};
