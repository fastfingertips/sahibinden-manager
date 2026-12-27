import {
  extractSellerKeyFromUrl,
  isSellerBlocked,
  normalizeSellerName,
  type BlockedSellerStore,
} from '@/utils/sellerBlacklist';
import { extractClassifiedId } from './tracker';
import { isClassicSearchView } from './utils';

const ENABLED_KEY = 'local:isSellerBlacklistEnabled';
const BLACKLIST_KEY = 'local:blocked-sellers';
const AD_SELLER_CACHE_KEY = 'local:ad-seller-cache';
const BTN_CLASS = 'sm-seller-block-btn';
const HIDDEN_CLASS = 'sm-seller-hidden';

let isEnabled = true;
let blacklist: BlockedSellerStore = {};
let adSellerCache: Record<string, string> = {};

const extractOwnerFromDetailPage = (): {
  box: HTMLElement;
  key: string;
  name: string;
} | null => {
  const box = document.querySelector<HTMLElement>(
    '.classifiedUserBox, .classified-owner-info, .classifiedUserContent',
  );
  if (!box) return null;

  const storeLink = box.querySelector<HTMLAnchorElement>('a[href*="sahibinden.com"]');
  const nameEl = box.querySelector<HTMLElement>(
    '.username-info-area h5, .username-info-area span, .store-name, h5',
  );
  const name = (nameEl?.textContent ?? storeLink?.textContent ?? '').replace(/\s+/g, ' ').trim();
  const urlKey = extractSellerKeyFromUrl(storeLink?.href);
  const key = urlKey ?? (name ? `name:${normalizeSellerName(name)}` : '');
  if (!key || !name) return null;

  return { box, key, name };
};

const applyDetailSellerButton = (): void => {
  if (!isEnabled) {
    document.querySelectorAll(`.${BTN_CLASS}`).forEach((el) => el.remove());
    return;
  }

  const adId = extractClassifiedId();
  if (!adId) return;

  const owner = extractOwnerFromDetailPage();
  if (!owner) return;

  if (adSellerCache[adId] !== owner.key) {
    const nextCache = { ...adSellerCache, [adId]: owner.key };
    const keys = Object.keys(nextCache);
    if (keys.length > 2000) {
      delete nextCache[keys[0]];
    }
    adSellerCache = nextCache;
    void storage.setItem(AD_SELLER_CACHE_KEY, nextCache);
  }

  const blocked = Boolean(blacklist[owner.key]);
  let btn = owner.box.querySelector<HTMLButtonElement>(`.${BTN_CLASS}`);
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    owner.box.appendChild(btn);
  }

  btn.className = `${BTN_CLASS}${blocked ? ' is-blocked' : ''}`;
  btn.textContent = blocked ? 'Satıcı Engelli (Kaldır)' : 'Satıcıyı Engelle';
  btn.title = `${owner.name} satıcısının tüm ilanlarını gizle/göster`;
  btn.onclick = () => {
    const next = { ...blacklist };
    if (next[owner.key]) {
      delete next[owner.key];
    } else {
      next[owner.key] = { key: owner.key, name: owner.name, blockedAt: Date.now() };
    }
    blacklist = next;
    void storage.setItem(BLACKLIST_KEY, next);
    applySellerBlacklist();
  };
};

const applySearchSellerFilter = (): void => {
  if (!isClassicSearchView()) return;

  const rows = document.querySelectorAll<HTMLTableRowElement>(
    '#searchResultsTable tbody tr.searchResultsItem:not(.nativeAd)',
  );

  rows.forEach((row) => {
    if (!isEnabled || Object.keys(blacklist).length === 0) {
      row.classList.remove(HIDDEN_CLASS);
      return;
    }

    const adId = row.getAttribute('data-id');
    const cachedKey = adId ? adSellerCache[adId] : undefined;
    const storeAnchor = row.querySelector<HTMLAnchorElement>('a[href*=".sahibinden.com"]');
    const storeKey = extractSellerKeyFromUrl(storeAnchor?.href);
    const storeText = storeAnchor?.textContent?.trim();

    const hidden = isSellerBlocked(blacklist, [cachedKey, storeKey, storeText]);
    row.classList.toggle(HIDDEN_CLASS, hidden);
  });
};

export const applySellerBlacklist = (): void => {
  applyDetailSellerButton();
  applySearchSellerFilter();
};

export const initSellerBlacklist = (): void => {
  void Promise.all([
    storage.getItem<boolean>(ENABLED_KEY),
    storage.getItem<BlockedSellerStore>(BLACKLIST_KEY),
    storage.getItem<Record<string, string>>(AD_SELLER_CACHE_KEY),
  ]).then(([enabled, list, cache]) => {
    isEnabled = enabled !== false;
    blacklist = list ?? {};
    adSellerCache = cache ?? {};
    applySellerBlacklist();
  });

  storage.watch<boolean>(ENABLED_KEY, (newVal) => {
    isEnabled = newVal !== false;
    applySellerBlacklist();
  });

  storage.watch<BlockedSellerStore>(BLACKLIST_KEY, (newVal) => {
    blacklist = newVal ?? {};
    applySellerBlacklist();
  });
};
