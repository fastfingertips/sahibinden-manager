export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  maxReachablePage: number;
}

const MAX_SAHIBINDEN_OFFSET = 950;

export const parseTotalPagesFromText = (text: string): number => {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const match = normalized.match(/Toplam\s+([\d.]+)\s+sayfa/i);
  if (!match) return 1;
  const parsed = Number.parseInt(match[1].replace(/\./g, ''), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
};

export const detectPageSize = (currentUrl: string, itemRowCount: number): number => {
  try {
    const url = new URL(currentUrl);
    const param = Number.parseInt(url.searchParams.get('pagingSize') || '', 10);
    if (param === 50 || param === 20) return param;
  } catch {
    // URL ayrıştırılamazsa satır sayısından tahmin et
  }
  return itemRowCount > 25 ? 50 : 20;
};

export const computeMaxReachablePage = (totalPages: number, pageSize: number): number => {
  const safeSize = pageSize === 50 ? 50 : 20;
  const offsetCapPage = Math.floor(MAX_SAHIBINDEN_OFFSET / safeSize) + 1;
  return Math.max(1, Math.min(totalPages, offsetCapPage));
};

export const buildPageUrl = (currentUrl: string, pageNumber: number, pageSize: number): string => {
  const url = new URL(currentUrl);
  const safePage = Math.max(1, pageNumber);
  const offset = (safePage - 1) * pageSize;
  if (offset === 0) {
    url.searchParams.delete('pagingOffset');
  } else {
    url.searchParams.set('pagingOffset', String(offset));
  }
  if (pageSize === 50) {
    url.searchParams.set('pagingSize', '50');
  }
  return url.toString();
};

export const isChallengeDocument = (doc: Document): boolean => {
  const title = (doc.title || '').toLowerCase();
  if (
    title.includes('olağan dışı') ||
    title.includes('just a moment') ||
    title.includes('doğrulama')
  ) {
    return true;
  }
  if (
    doc.querySelector('#challenge-form, .cf-turnstile, iframe[src*="challenges.cloudflare.com"]')
  ) {
    return true;
  }
  return !doc.querySelector('#searchResultsTable, table.searchResultsTable');
};
