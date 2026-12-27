import { describe, it, expect } from 'vitest';
import {
  analyzeMessageSecurity,
  extractUnverifiedLinks,
  isTrustedSahibindenUrl,
} from './messageSecurity';

describe('messageSecurity', () => {
  it('allows trusted sahibinden.com and shbdn.com URLs', () => {
    expect(isTrustedSahibindenUrl('https://www.sahibinden.com/ilan/123')).toBe(true);
    expect(isTrustedSahibindenUrl('https://i0.shbdn.com/photos/1.jpg')).toBe(true);
    expect(isTrustedSahibindenUrl('https://sahibinden-odeme.evil.com/pay')).toBe(false);
  });

  it('extracts unverified external links and shortened URLs', () => {
    const links = extractUnverifiedLinks(
      'Bakınız https://www.sahibinden.com/ilan/1 ve https://bit.ly/fake-pay veya www.sahte-odeme.com',
    );
    expect(links).toEqual(['https://bit.ly/fake-pay', 'www.sahte-odeme.com']);
  });

  it('flags phishing signals and external links in messages', () => {
    const res = analyzeMessageSecurity('Kapora için ödeme linki: https://wa.me/905551112233');
    expect(res.isSuspicious).toBe(true);
    expect(res.unverifiedLinks).toEqual(['https://wa.me/905551112233']);
    expect(res.signals.length).toBeGreaterThanOrEqual(2);
  });
});
