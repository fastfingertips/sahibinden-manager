import {
  buildPageUrl,
  computeMaxReachablePage,
  detectPageSize,
  isChallengeDocument,
  parseTotalPagesFromText,
} from '@/utils/pagination';
import { isClassicSearchView } from './utils';

const BTN_CLASS = 'sm-load-all-btn';
const REQUEST_DELAY_MS = 1100;

let activeController: AbortController | null = null;
let activeUrl = '';
let isFinishedForCurrentUrl = false;

const sleep = (ms: number, signal: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true },
    );
  });

const getPaginationMeta = (): {
  currentPage: number;
  totalPages: number;
  maxReachablePage: number;
  pageSize: number;
  hasNext: boolean;
} | null => {
  const nav = document.querySelector('.pageNavigator');
  if (!nav) return null;

  const hasNext = Boolean(nav.querySelector('a.prevNextBut[title="Sonraki"]'));
  const currentEl = nav.querySelector('span.currentPage');
  const currentPage = Number.parseInt(currentEl?.textContent?.trim() || '1', 10) || 1;
  const mbdef = nav.querySelector<HTMLElement>('p.mbdef');
  const totalPagesText = mbdef?.dataset.smOrigText || mbdef?.textContent || '';
  const totalPages = parseTotalPagesFromText(totalPagesText);
  const itemCount = document.querySelectorAll(
    '#searchResultsTable tbody tr.searchResultsItem[data-id], table.searchResultsTable tbody tr.searchResultsItem[data-id]',
  ).length;
  const pageSize = detectPageSize(window.location.href, itemCount);
  const maxReachablePage = computeMaxReachablePage(totalPages, pageSize);

  if (!hasNext && currentPage >= maxReachablePage) return null;

  return { currentPage, totalPages, maxReachablePage, pageSize, hasNext };
};

const updatePageNavigatorSummary = (
  startPage: number,
  endPage: number,
  totalPages: number,
  loadedCount: number,
): void => {
  const mbdef = document.querySelector<HTMLElement>('.pageNavigator p.mbdef');
  if (!mbdef) return;
  if (!mbdef.dataset.smOrigText) {
    mbdef.dataset.smOrigText = mbdef.textContent || '';
  }
  const formattedTotal = totalPages.toLocaleString('tr-TR');
  mbdef.textContent =
    endPage > startPage
      ? `Toplam ${formattedTotal} sayfa içinden ${startPage}–${endPage}. sayfalar gösteriliyor (${loadedCount} ilan).`
      : mbdef.dataset.smOrigText;
};

const setButtonLabel = (btn: HTMLButtonElement, text: string): void => {
  btn.textContent = text;
};

const appendRowsFromDocument = (
  doc: Document,
  tbody: HTMLElement,
  seenIds: Set<string>,
): number => {
  const fetchedRows = doc.querySelectorAll<HTMLTableRowElement>(
    '#searchResultsTable tbody tr.searchResultsItem[data-id], table.searchResultsTable tbody tr.searchResultsItem[data-id]',
  );
  let added = 0;
  fetchedRows.forEach((row) => {
    if (row.classList.contains('nativeAd') || row.classList.contains('classicNativeAd')) {
      return;
    }
    const id = row.dataset.id;
    if (!id || seenIds.has(id)) return;
    seenIds.add(id);
    tbody.appendChild(document.importNode(row, true));
    added += 1;
  });
  return added;
};

const loadRemainingPages = async (btn: HTMLButtonElement): Promise<void> => {
  const meta = getPaginationMeta();
  const tbody = document.querySelector<HTMLElement>(
    '#searchResultsTable tbody, table.searchResultsTable tbody',
  );
  if (!meta || !tbody) return;

  if (activeController) {
    activeController.abort();
    activeController = null;
    return;
  }

  const controller = new AbortController();
  activeController = controller;

  const seenIds = new Set<string>();
  tbody.querySelectorAll<HTMLTableRowElement>('tr.searchResultsItem[data-id]').forEach((row) => {
    if (row.dataset.id) seenIds.add(row.dataset.id);
  });

  let stoppedReason: 'aborted' | 'limit' | 'done' = 'done';

  try {
    for (let page = meta.currentPage + 1; page <= meta.maxReachablePage; page += 1) {
      setButtonLabel(btn, `Durdur (${page}/${meta.maxReachablePage})`);
      await sleep(REQUEST_DELAY_MS, controller.signal);

      const pageUrl = buildPageUrl(window.location.href, page, meta.pageSize);
      const response = await fetch(pageUrl, {
        credentials: 'include',
        signal: controller.signal,
      });

      if (!response.ok) {
        stoppedReason = 'limit';
        break;
      }

      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      if (isChallengeDocument(doc)) {
        stoppedReason = 'limit';
        break;
      }

      const added = appendRowsFromDocument(doc, tbody, seenIds);
      if (added === 0) break;
      updatePageNavigatorSummary(meta.currentPage, page, meta.totalPages, seenIds.size);
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      stoppedReason = 'aborted';
    } else {
      stoppedReason = 'limit';
    }
  } finally {
    if (activeController === controller) {
      activeController = null;
    }
  }

  if (stoppedReason === 'done') {
    isFinishedForCurrentUrl = true;
    btn.disabled = true;
    btn.classList.add('is-active');
    setButtonLabel(btn, `Tümü (${seenIds.size})`);
    return;
  }

  if (stoppedReason === 'limit') {
    setButtonLabel(btn, `Durduruldu (${seenIds.size})`);
  } else {
    setButtonLabel(btn, `Devam Et (${seenIds.size})`);
  }
};

const insertButtonIntoSortSizeOptions = (
  sortSizeOptions: HTMLElement,
  btn: HTMLButtonElement,
): void => {
  const menu = sortSizeOptions.querySelector<HTMLUListElement>('ul.sort-size-menu');
  if (menu) {
    const li = document.createElement('li');
    li.className = 'sm-load-all-li';
    li.appendChild(btn);
    menu.appendChild(li);
    return;
  }

  const trailingText = Array.from(sortSizeOptions.childNodes).find(
    (node) => node.nodeType === Node.TEXT_NODE && /sonuç/i.test(node.textContent || ''),
  );
  if (trailingText) {
    sortSizeOptions.insertBefore(btn, trailingText);
    sortSizeOptions.insertBefore(document.createTextNode(' '), trailingText);
  } else {
    sortSizeOptions.appendChild(btn);
  }
};

export const handleLoadAllPagesButton = (): void => {
  if (!isClassicSearchView()) return;

  if (activeUrl !== window.location.href) {
    if (activeController) {
      activeController.abort();
      activeController = null;
    }
    activeUrl = window.location.href;
    isFinishedForCurrentUrl = false;
  }

  const nav = document.querySelector('.pageNavigator');
  if (!nav) return;

  const sortSizeOptions = nav.querySelector<HTMLElement>('.sortSizeOptions');
  const host = sortSizeOptions || nav;
  const existing = host.querySelector<HTMLButtonElement>(`.${BTN_CLASS}`);
  const meta = getPaginationMeta();

  if (!meta && !isFinishedForCurrentUrl) {
    existing?.remove();
    return;
  }

  if (existing) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = BTN_CLASS;
  btn.title = 'Sonraki sayfalardaki ilanları sırayla bu tabloya ekler (en fazla 1000 ilan)';
  btn.textContent = 'Tümü';

  btn.addEventListener('click', () => {
    void loadRemainingPages(btn);
  });

  if (sortSizeOptions) {
    insertButtonIntoSortSizeOptions(sortSizeOptions, btn);
  } else {
    host.appendChild(btn);
  }
};
