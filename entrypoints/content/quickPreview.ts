import { analyzeListingConsistency } from '@/utils/listingConsistency';
import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:isQuickPreviewEnabled';
const BTN_CLASS = 'sm-quick-preview-btn';
const BACKDROP_CLASS = 'sm-quick-preview-backdrop';

interface PreviewData {
  title: string;
  price: string;
  specs: Array<[string, string]>;
  description: string;
  warningText?: string;
}

let isQuickPreviewEnabled = true;
const previewCache = new Map<string, PreviewData>();

const closePreviewModal = (): void => {
  document.querySelectorAll(`.${BACKDROP_CLASS}`).forEach((el) => el.remove());
};

const parsePreviewHtml = (html: string, fallbackTitle: string): PreviewData => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const title =
    (doc.querySelector('.classifiedDetailTitle h1')?.textContent ?? fallbackTitle)
      .replace(/\s+/g, ' ')
      .trim() || fallbackTitle;
  const price = (
    doc.querySelector<HTMLInputElement>('#favoriteClassifiedPrice')?.value ||
    doc.querySelector('.classifiedInfo .classifiedInfoPrice, .classifiedInfo h3')?.textContent ||
    ''
  )
    .replace(/\s+/g, ' ')
    .trim();

  const specs: Array<[string, string]> = [];
  doc.querySelectorAll('.classifiedInfoList li').forEach((li) => {
    if (specs.length >= 8) return;
    const k = (li.querySelector('strong')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    const v = (li.querySelector('span')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (k && v) specs.push([k, v]);
  });

  const description = (doc.querySelector('#classifiedDescription')?.textContent ?? '')
    .replace(/\s+\n/g, '\n')
    .trim()
    .slice(0, 600);

  const paintedPartCount = doc.querySelectorAll(
    '.car-parts .painted, .car-parts [class*="painted"]',
  ).length;
  const changedPartCount = doc.querySelectorAll(
    '.car-parts .changed, .car-parts [class*="changed"]',
  ).length;
  const consistency = analyzeListingConsistency({
    title,
    description,
    paintedPartCount,
    changedPartCount,
  });

  return {
    title,
    price,
    specs,
    description,
    warningText: consistency.reasons[0],
  };
};

const openPreviewModal = async (adId: string, url: string, fallbackTitle: string) => {
  closePreviewModal();

  const backdrop = document.createElement('div');
  backdrop.className = BACKDROP_CLASS;
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePreviewModal();
  });

  const card = document.createElement('div');
  card.className = 'sm-quick-preview-card';
  card.textContent = 'İlan önizlemesi yükleniyor...';
  backdrop.appendChild(card);
  document.body.appendChild(backdrop);

  try {
    let data = previewCache.get(adId);
    if (!data) {
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const html = await res.text();
      data = parsePreviewHtml(html, fallbackTitle);
      previewCache.set(adId, data);
    }

    card.replaceChildren();

    const head = document.createElement('div');
    head.className = 'sm-quick-preview-head';
    const titleEl = document.createElement('h3');
    titleEl.className = 'sm-quick-preview-title';
    titleEl.textContent = data.title;
    const priceEl = document.createElement('span');
    priceEl.className = 'sm-quick-preview-price';
    priceEl.textContent = data.price || '—';
    head.append(titleEl, priceEl);
    card.appendChild(head);

    if (data.warningText) {
      const warn = document.createElement('div');
      warn.style.cssText =
        'margin-bottom:8px;padding:6px 8px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;border-radius:2px;font-weight:600;';
      warn.textContent = data.warningText;
      card.appendChild(warn);
    }

    if (data.specs.length > 0) {
      const specsGrid = document.createElement('div');
      specsGrid.className = 'sm-quick-preview-specs';
      for (const [k, v] of data.specs) {
        const item = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = `${k}: `;
        item.append(strong, v);
        specsGrid.appendChild(item);
      }
      card.appendChild(specsGrid);
    }

    if (data.description) {
      const desc = document.createElement('div');
      desc.className = 'sm-quick-preview-desc';
      desc.textContent = data.description;
      card.appendChild(desc);
    }

    const actions = document.createElement('div');
    actions.className = 'sm-quick-preview-actions';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'sm-quick-preview-close';
    closeBtn.textContent = 'Kapat';
    closeBtn.addEventListener('click', closePreviewModal);

    const openLink = document.createElement('a');
    openLink.className = 'sm-quick-preview-open';
    openLink.href = url;
    openLink.target = '_blank';
    openLink.rel = 'noopener noreferrer';
    openLink.textContent = 'İlana Git';

    actions.append(closeBtn, openLink);
    card.appendChild(actions);
  } catch {
    card.replaceChildren();
    const err = document.createElement('p');
    err.textContent = 'İlan önizlemesi şu an yüklenemedi; ilanı yeni sekmede açabilirsiniz.';
    const actions = document.createElement('div');
    actions.className = 'sm-quick-preview-actions';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'sm-quick-preview-close';
    closeBtn.textContent = 'Kapat';
    closeBtn.addEventListener('click', closePreviewModal);
    const openLink = document.createElement('a');
    openLink.className = 'sm-quick-preview-open';
    openLink.href = url;
    openLink.target = '_blank';
    openLink.rel = 'noopener noreferrer';
    openLink.textContent = 'Yeni Sekmede Aç';
    actions.append(closeBtn, openLink);
    card.append(err, actions);
  }
};

export const applyQuickPreviewButtons = (): void => {
  if (!isQuickPreviewEnabled || !isClassicSearchView()) {
    document.querySelectorAll(`.${BTN_CLASS}`).forEach((el) => el.remove());
    return;
  }

  document
    .querySelectorAll<HTMLTableRowElement>(
      '#searchResultsTable tbody tr.searchResultsItem:not(.nativeAd)',
    )
    .forEach((row) => {
      const adId = row.getAttribute('data-id');
      const titleLink = row.querySelector<HTMLAnchorElement>(
        'td.searchResultsTitleValue a.classifiedTitle',
      );
      if (!adId || !titleLink) return;
      if (titleLink.parentElement?.querySelector(`.${BTN_CLASS}`)) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = BTN_CLASS;
      btn.textContent = 'Önizle';
      btn.title = 'Sekme açmadan hızlı ilan önizlemesi';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        void openPreviewModal(
          adId,
          titleLink.href,
          titleLink.textContent?.trim() ?? `İlan #${adId}`,
        );
      });

      titleLink.parentElement?.appendChild(btn);
    });
};

export const initQuickPreview = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isQuickPreviewEnabled = val !== false;
    applyQuickPreviewButtons();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isQuickPreviewEnabled = newVal !== false;
    applyQuickPreviewButtons();
  });
};
