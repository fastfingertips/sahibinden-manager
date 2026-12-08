import { describe, expect, it } from 'vitest';
import { buildSearchCsv, escapeCsvCell, normalizeCsvText } from './csvExport';

describe('utils/csvExport', () => {
  it('normalizes whitespace and newlines', () => {
    expect(normalizeCsvText('  Temiz\n\t  Araç   2022  ')).toBe('Temiz Araç 2022');
  });

  it('escapes delimiters and double quotes', () => {
    expect(escapeCsvCell('1.250.000 TL')).toBe('1.250.000 TL');
    expect(escapeCsvCell('Bakımlı; "hatasız" araç')).toBe('"Bakımlı; ""hatasız"" araç"');
  });

  it('builds UTF-8 BOM CSV with semicolon delimiter', () => {
    const csv = buildSearchCsv(
      ['İlan No', 'Başlık', 'Fiyat'],
      [['123', 'Şahin; Temiz', '250.000 TL']],
    );
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toBe('\uFEFFİlan No;Başlık;Fiyat\r\n123;"Şahin; Temiz";250.000 TL');
  });
});
