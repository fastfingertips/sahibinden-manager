import { analyzeListingConsistency } from '@/utils/listingConsistency';
import { extractClassifiedId, extractClassifiedTitle } from './tracker';

const STORAGE_KEY = 'local:isConsistencyCheckEnabled';
const BANNER_CLASS = 'sm-consistency-banner';

let isConsistencyCheckEnabled = true;

const clearConsistencyBanner = (): void => {
  document.querySelectorAll(`.${BANNER_CLASS}`).forEach((el) => el.remove());
};

export const applyListingConsistencyCheck = (): void => {
  if (!isConsistencyCheckEnabled) {
    clearConsistencyBanner();
    return;
  }

  const adId = extractClassifiedId();
  if (!adId) {
    clearConsistencyBanner();
    return;
  }

  const descriptionEl = document.querySelector<HTMLElement>('#classifiedDescription');
  const infoBox = document.querySelector<HTMLElement>('.classifiedInfo');
  if (!descriptionEl || !infoBox) return;

  const title = extractClassifiedTitle();
  const description = descriptionEl.textContent ?? '';

  const paintedPartCount = document.querySelectorAll(
    '.car-parts .painted, .car-parts [class*="painted"], .car-parts [data-status="painted"]',
  ).length;
  const changedPartCount = document.querySelectorAll(
    '.car-parts .changed, .car-parts [class*="changed"], .car-parts [data-status="changed"]',
  ).length;

  const result = analyzeListingConsistency({
    title,
    description,
    paintedPartCount,
    changedPartCount,
  });

  const existing = infoBox.querySelector<HTMLDivElement>(`.${BANNER_CLASS}`);
  if (result.status === 'clean') {
    existing?.remove();
    return;
  }

  const banner = existing ?? document.createElement('div');
  banner.className = `${BANNER_CLASS} ${result.status === 'inconsistent' ? 'is-inconsistent' : 'is-warning'}`;
  banner.replaceChildren();

  const heading = document.createElement('div');
  heading.className = 'sm-consistency-title';
  heading.textContent =
    result.status === 'inconsistent'
      ? 'Tutarsızlık Uyarısı (Başlık ↔ Açıklama/Ekspertiz)'
      : 'Hasar / İşlem Dikkat Notu';

  const list = document.createElement('ul');
  list.className = 'sm-consistency-list';
  for (const reason of result.reasons) {
    const li = document.createElement('li');
    li.textContent = reason;
    list.appendChild(li);
  }

  banner.append(heading, list);
  if (!existing) {
    infoBox.insertBefore(banner, infoBox.firstChild);
  }
};

export const initListingConsistencyCheck = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isConsistencyCheckEnabled = val !== false;
    applyListingConsistencyCheck();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isConsistencyCheckEnabled = newVal !== false;
    applyListingConsistencyCheck();
  });
};
