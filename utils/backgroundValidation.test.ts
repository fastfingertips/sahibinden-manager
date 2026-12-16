import { describe, expect, it } from 'vitest';
import {
  extractAdIdFromSelection,
  extractAdIdFromUrl,
  filterAllowedSahibindenUrls,
  isAllowedDownloadUrl,
  isTrustedMessageSender,
  sanitizeDownloadFilename,
} from './backgroundValidation';

describe('backgroundValidation', () => {
  it('allows only https shbdn.com and sahibinden.com image URLs', () => {
    expect(isAllowedDownloadUrl('https://i0.shbdn.com/photos/12/34/56.jpg')).toBe(true);
    expect(isAllowedDownloadUrl('https://www.sahibinden.com/static/img.png')).toBe(true);
    expect(isAllowedDownloadUrl('http://i0.shbdn.com/photos/1.jpg')).toBe(false);
    expect(isAllowedDownloadUrl('https://evil.example.com/a.jpg')).toBe(false);
    expect(isAllowedDownloadUrl('javascript:alert(1)')).toBe(false);
  });

  it('sanitizes download filenames and blocks path traversal', () => {
    expect(sanitizeDownloadFilename('sahibinden/12345_1.jpg')).toBe('sahibinden/12345_1.jpg');
    expect(sanitizeDownloadFilename('../../Windows/System32/evil?.exe')).toBe(
      'Windows/System32/evil_.exe',
    );
    expect(sanitizeDownloadFilename('..')).toMatch(/^sahibinden_\d+\.jpg$/);
  });

  it('filters OPEN_TABS URLs strictly to https sahibinden.com', () => {
    expect(
      filterAllowedSahibindenUrls([
        'https://www.sahibinden.com/ilan/123',
        'https://sahibinden.com/kategori',
        'http://www.sahibinden.com/ilan/123',
        'https://evil.com/phish',
        123,
      ]),
    ).toEqual(['https://www.sahibinden.com/ilan/123', 'https://sahibinden.com/kategori']);
  });

  it('validates trusted runtime message senders', () => {
    expect(
      isTrustedMessageSender({ id: 'ext-1', origin: 'https://www.sahibinden.com' }, 'ext-1'),
    ).toBe(true);
    expect(
      isTrustedMessageSender(
        { id: 'ext-1', url: 'chrome-extension://ext-1/options.html' },
        'ext-1',
      ),
    ).toBe(true);
    expect(
      isTrustedMessageSender({ id: 'other', origin: 'https://www.sahibinden.com' }, 'ext-1'),
    ).toBe(false);
    expect(isTrustedMessageSender({ id: 'ext-1', origin: 'https://evil.com' }, 'ext-1')).toBe(
      false,
    );
  });

  it('extracts listing IDs from sahibinden URLs and text selections', () => {
    expect(
      extractAdIdFromUrl('https://www.sahibinden.com/ilan/vasita-otomobil-1234567890/detay'),
    ).toBe('1234567890');
    expect(extractAdIdFromUrl('https://evil.com/ilan/1234567890/detay')).toBeNull();
    expect(extractAdIdFromSelection(' #1234567890 ')).toBe('1234567890');
    expect(extractAdIdFromSelection('not an id')).toBeNull();
  });

  it('validates trusted runtime message senders', () => {
    expect(
      isTrustedMessageSender({ id: 'ext-1', origin: 'https://www.sahibinden.com' }, 'ext-1'),
    ).toBe(true);
    expect(
      isTrustedMessageSender(
        { id: 'ext-1', url: 'chrome-extension://ext-1/options.html' },
        'ext-1',
      ),
    ).toBe(true);
    expect(
      isTrustedMessageSender({ id: 'other', origin: 'https://www.sahibinden.com' }, 'ext-1'),
    ).toBe(false);
    expect(isTrustedMessageSender({ id: 'ext-1', origin: 'https://evil.com' }, 'ext-1')).toBe(
      false,
    );
  });

  it('extracts listing IDs from sahibinden URLs and text selections', () => {
    expect(
      extractAdIdFromUrl('https://www.sahibinden.com/ilan/vasita-otomobil-1234567890/detay'),
    ).toBe('1234567890');
    expect(extractAdIdFromUrl('https://evil.com/ilan/1234567890/detay')).toBeNull();
    expect(extractAdIdFromSelection(' #1234567890 ')).toBe('1234567890');
    expect(extractAdIdFromSelection('not an id')).toBeNull();
  });
});
