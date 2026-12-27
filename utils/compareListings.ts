export const COMPARE_STORAGE_KEY = 'local:compare-listings';
export const MAX_COMPARE_ITEMS = 5;

export interface CompareListingItem {
  id: string;
  title: string;
  url: string;
  price?: string;
  location?: string;
  specs: Record<string, string>;
  addedAt: number;
}

export interface CompareSpecRow {
  label: string;
  values: string[];
  isDifferent: boolean;
}

export const toggleCompareListing = (
  items: CompareListingItem[],
  candidate: CompareListingItem,
): CompareListingItem[] => {
  const exists = items.some((item) => item.id === candidate.id);
  if (exists) {
    return items.filter((item) => item.id !== candidate.id);
  }
  const next = [...items, candidate];
  if (next.length > MAX_COMPARE_ITEMS) {
    return next.slice(next.length - MAX_COMPARE_ITEMS);
  }
  return next;
};

export const buildCompareSpecRows = (
  items: CompareListingItem[],
  onlyDifferences = false,
): CompareSpecRow[] => {
  if (items.length === 0) return [];

  const keys: string[] = ['Fiyat', 'Konum'];
  const seen = new Set(keys);

  for (const item of items) {
    for (const key of Object.keys(item.specs)) {
      if (!seen.has(key)) {
        seen.add(key);
        keys.push(key);
      }
    }
  }

  const rows: CompareSpecRow[] = keys.map((label) => {
    const values = items.map((item) => {
      if (label === 'Fiyat') return item.price || '—';
      if (label === 'Konum') return item.location || '—';
      return item.specs[label] || '—';
    });
    const uniqueNonEmpty = new Set(values);
    const isDifferent = items.length > 1 && uniqueNonEmpty.size > 1;
    return { label, values, isDifferent };
  });

  return onlyDifferences ? rows.filter((r) => r.isDifferent) : rows;
};
