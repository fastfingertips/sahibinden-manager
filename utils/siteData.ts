export interface SiteCookieItem {
  name: string;
  value: string;
  domain: string;
  path: string;
  secure: boolean;
  httpOnly: boolean;
  expirationDate?: number;
  storeId?: string;
}

export interface SiteStorageEntry {
  area: 'localStorage' | 'sessionStorage';
  key: string;
  value: string;
}

export const buildCookieUrl = (cookie: {
  domain: string;
  path?: string;
  secure?: boolean;
}): string => {
  const protocol = cookie.secure ? 'https:' : 'http:';
  const cleanDomain = cookie.domain.replace(/^\./, '');
  const cleanPath = cookie.path && cookie.path.startsWith('/') ? cookie.path : '/';
  return `${protocol}//${cleanDomain}${cleanPath}`;
};

export const isSahibindenCookieDomain = (domain: string): boolean => {
  const clean = domain.replace(/^\./, '').toLowerCase();
  return clean === 'sahibinden.com' || clean.endsWith('.sahibinden.com');
};
