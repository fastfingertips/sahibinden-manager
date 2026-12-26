import { describe, it, expect } from 'vitest';
import { analyzeListingConsistency } from './listingConsistency';

describe('listingConsistency', () => {
  it('detects inconsistency when title claims boyasız/hatasız but description or diagram shows paint', () => {
    const res = analyzeListingConsistency({
      title: '2020 Model Hatasız Boyasız',
      description: 'Sol ön çamurluk boyalı, başka bir şeyi yoktur.',
      paintedPartCount: 1,
    });
    expect(res.status).toBe('inconsistent');
    expect(res.reasons.length).toBeGreaterThan(0);
  });

  it('respects Turkish negations like tramer yoktur / değişen yok', () => {
    const res = analyzeListingConsistency({
      title: 'Hatasız Boyasız Değişensiz Tramersiz',
      description: 'Aracımda boya yoktur, değişen yoktur, tramer kaydı yoktur.',
      paintedPartCount: 0,
      changedPartCount: 0,
    });
    expect(res.status).toBe('clean');
    expect(res.reasons).toEqual([]);
  });

  it('flags structural keywords even without clean claim in title', () => {
    const res = analyzeListingConsistency({
      title: '2018 Model Temiz Sedan',
      description: 'Sağ podye ve airbag işlemli.',
    });
    expect(res.status).toBe('warning');
    expect(res.structuralFlags).toContain('Podye');
    expect(res.structuralFlags).toContain('Airbag');
  });
});
