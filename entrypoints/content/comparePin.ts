import {
  COMPARE_STORAGE_KEY,
  toggleCompareListing,
  type CompareListingItem,
} from '@/utils/compareListings';
import { extractClassifiedId, extractClassifiedTitle } from './tracker';

const BTN_CLASS = 'sm-compare-pin-btn';

let compareItems: CompareListingItem[] = [];

const extractDetailCompareItem = (adId: string): CompareListingItem => {
  const infoBox = document.querySelector<HTMLElement>('.classifiedInfo');
  const priceText =
    infoBox?.querySelector<HTMLInputElement>('#favoriteClassifiedPrice')?.value ||
    infoBox?.querySelector<HTMLElement>('.classifiedInfoPrice, h3')?.textContent ||
    '';
  const locationText = (infoBox?.querySelector<HTMLElement>('h2')?.textContent ?? '')
    .replace(/\s+/g, ' ')
    .trim();

  const specs: Record<string, string> = {};
  infoBox?.querySelectorAll<HTMLLIElement>('.classifiedInfoList li').forEach((li) => {
    const key = (li.querySelector('strong')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    const val = (li.querySelector('span')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (key && val) {
      specs[key] = val;
    }
  });

  return {
    id: adId,
    title: extractClassifiedTitle(),
    url: window.location.href,
    price: priceText.replace(/\s+/g, ' ').trim() || undefined,
    location: locationText || undefined,
    specs,
    addedAt: Date.now(),
  };
};

export const applyComparePinButton = (): void => {
  const adId = extractClassifiedId();
  const infoBox = document.querySelector<HTMLElement>('.classifiedInfo');
  if (!adId || !infoBox) return;

  const isPinned = compareItems.some((item) => item.id === adId);
  let btn = infoBox.querySelector<HTMLButtonElement>(`.${BTN_CLASS}`);
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    infoBox.appendChild(btn);
  }

  btn.className = `${BTN_CLASS}${isPinned ? ' is-pinned' : ''}`;
  btn.textContent = isPinned
    ? `Karşılaştırmada (${compareItems.length}/5)`
    : `Karşılaştır (${compareItems.length}/5)`;
  btn.title = 'Tam sayfa panelde yan yana karşılaştırmak için ekle/çıkar';
  btn.onclick = () => {
    const candidate = extractDetailCompareItem(adId);
    const next = toggleCompareListing(compareItems, candidate);
    compareItems = next;
    void storage.setItem(COMPARE_STORAGE_KEY, next);
    applyComparePinButton();
  };
};

export const initComparePin = (): void => {
  void storage.getItem<CompareListingItem[]>(COMPARE_STORAGE_KEY).then((list) => {
    compareItems = Array.isArray(list) ? list : [];
    applyComparePinButton();
  });

  storage.watch<CompareListingItem[]>(COMPARE_STORAGE_KEY, (newList) => {
    compareItems = Array.isArray(newList) ? newList : [];
    applyComparePinButton();
  });
};
