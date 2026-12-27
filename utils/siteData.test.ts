import { describe, it, expect } from 'vitest';
import { buildCookieUrl, isSahibindenCookieDomain } from './siteData';

describe('siteData', () => {
  it('builds valid cookie URLs from domain, path, and secure flag', () => {
    expect(buildCookieUrl({ domain: '.sahibinden.com', path: '/', secure: true })).toBe(
      'https://sahibinden.com/',
    );
    expect(buildCookieUrl({ domain: 'www.sahibinden.com', path: '/ilan', secure: false })).toBe(
      'http://www.sahibinden.com/ilan',
    );
  });

  it('validates sahibinden.com cookie domains strictly', () => {
    expect(isSahibindenCookieDomain('.sahibinden.com')).toBe(true);
    expect(isSahibindenCookieDomain('www.sahibinden.com')).toBe(true);
    expect(isSahibindenCookieDomain('evil-sahibinden.com')).toBe(false);
  });
});
