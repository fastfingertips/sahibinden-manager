import { describe, it, expect } from 'vitest';
import { buildRangeFilterUrl, selectRangeOptionIds } from './housingRange';

describe('housingRange', () => {
  const options = [
    { id: '1', label: '0', sortOrder: 0 },
    { id: '2', label: '1', sortOrder: 1 },
    { id: '3', label: '2', sortOrder: 2 },
    { id: '4', label: '3', sortOrder: 3 },
  ];

  it('selects option IDs within inclusive min/max bounds', () => {
    expect(selectRangeOptionIds(options, 1, 2)).toEqual(['2', '3']);
    expect(selectRangeOptionIds(options, 2, null)).toEqual(['3', '4']);
    expect(selectRangeOptionIds(options, null, 1)).toEqual(['1', '2']);
  });

  it('builds repeated query params and resets pagingOffset', () => {
    const next = buildRangeFilterUrl(
      'https://www.sahibinden.com/satilik-daire?pagingOffset=20&a812=99',
      'a812',
      ['2', '3'],
    );
    const parsed = new URL(next);
    expect(parsed.searchParams.getAll('a812')).toEqual(['2', '3']);
    expect(parsed.searchParams.has('pagingOffset')).toBe(false);
  });
});
