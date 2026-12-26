import { formatDate } from './date';

export const MAX_PRICE_HISTORY_RECORDS = 4000;

export interface PriceSnapshot {
  p: number;
  c: string;
  t: number;
}

export interface LocalPriceRecord {
  id: string;
  first: PriceSnapshot;
  last: PriceSnapshot;
  prev?: PriceSnapshot;
  changes: number;
  min: number;
  max: number;
}

export type LocalPriceStore = Record<string, LocalPriceRecord>;

export interface PriceChangeBadgeInfo {
  direction: 'down' | 'up';
  percent: number;
  label: string;
  tooltip: string;
  isFrequentManip: boolean;
}

const formatPriceValue = (value: number, currency: string): string => {
  const formatted = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formatted} ${currency}`;
};

export const upsertLocalPriceRecord = (
  store: LocalPriceStore,
  id: string,
  price: number,
  currency: string,
  now = Date.now(),
): { store: LocalPriceStore; changed: boolean } => {
  if (!id || !Number.isFinite(price) || price <= 0 || !currency) {
    return { store, changed: false };
  }

  const snap: PriceSnapshot = { p: price, c: currency, t: now };
  const existing = store[id];

  if (!existing) {
    return {
      store: {
        ...store,
        [id]: {
          id,
          first: snap,
          last: snap,
          changes: 0,
          min: price,
          max: price,
        },
      },
      changed: true,
    };
  }

  if (existing.last.c !== currency) {
    return {
      store: {
        ...store,
        [id]: {
          id,
          first: snap,
          last: snap,
          changes: 0,
          min: price,
          max: price,
        },
      },
      changed: true,
    };
  }

  if (existing.last.p === price) {
    return { store, changed: false };
  }

  return {
    store: {
      ...store,
      [id]: {
        id,
        first: existing.first,
        prev: existing.last,
        last: snap,
        changes: (existing.changes || 0) + 1,
        min: Math.min(existing.min, price),
        max: Math.max(existing.max, price),
      },
    },
    changed: true,
  };
};

export const pruneLocalPriceStore = (
  store: LocalPriceStore,
  maxRecords = MAX_PRICE_HISTORY_RECORDS,
): LocalPriceStore => {
  const entries = Object.entries(store);
  if (entries.length <= maxRecords) return store;

  entries.sort(([, a], [, b]) => {
    const aChanged = a.changes > 0 ? 1 : 0;
    const bChanged = b.changes > 0 ? 1 : 0;
    if (aChanged !== bChanged) return bChanged - aChanged;
    return (b.last?.t ?? 0) - (a.last?.t ?? 0);
  });

  return Object.fromEntries(entries.slice(0, maxRecords));
};

export const getPriceChangeBadgeInfo = (
  record: LocalPriceRecord | undefined,
): PriceChangeBadgeInfo | null => {
  if (!record || !record.prev) return null;
  if (record.prev.c !== record.last.c || record.prev.p <= 0) return null;
  if (record.last.p === record.prev.p) return null;

  const diff = record.last.p - record.prev.p;
  const percent = Math.abs((diff / record.prev.p) * 100);
  if (percent < 0.05) return null;

  const pctText =
    percent >= 10 ? Math.round(percent).toString() : percent.toFixed(1).replace(/\.0$/, '');
  const direction: 'down' | 'up' = diff < 0 ? 'down' : 'up';
  const label = direction === 'down' ? `▼ %${pctText}` : `▲ %${pctText}`;
  const isFrequentManip = (record.changes || 0) >= 3;

  const lines = [
    `${direction === 'down' ? 'Fiyat Düştü' : 'Fiyat Arttı'}: ${formatPriceValue(record.prev.p, record.prev.c)} → ${formatPriceValue(record.last.p, record.last.c)}`,
    `Son Görülme: ${formatDate(record.last.t)}`,
  ];
  if (record.first.p !== record.prev.p && record.first.c === record.last.c) {
    lines.push(
      `İlk Görülen (${formatDate(record.first.t)}): ${formatPriceValue(record.first.p, record.first.c)}`,
    );
  }
  if (isFrequentManip) {
    lines.push(`Dikkat: Sık fiyat değişimi (${record.changes} kez)`);
  }

  return {
    direction,
    percent,
    label,
    tooltip: lines.join('\n'),
    isFrequentManip,
  };
};
