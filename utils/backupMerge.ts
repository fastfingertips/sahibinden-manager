export interface ExcludedCategoryBackupItem {
  label: string;
  slug: string;
}

export interface TimestampedBackupRecord {
  adId?: string;
  updatedAt?: number;
  createdAt?: number;
  [key: string]: unknown;
}

export interface ViewedBackupRecord {
  id?: string;
  title?: string;
  url?: string;
  visitedAt?: number;
  lastVisitedAt?: number;
  firstVisitedAt?: number;
  visitCount?: number;
}

export type ViewedBackupValue = number | ViewedBackupRecord;

export interface BackupDataPayload {
  viewedListings: Record<string, ViewedBackupValue>;
  listingNotes: Record<string, TimestampedBackupRecord>;
  eliminatedListings: Record<string, TimestampedBackupRecord>;
  listingComments: Record<string, TimestampedBackupRecord>;
  ignoredRefurbishedIds: Record<string, boolean>;
  excludedKeywords: string[];
  excludedCategories: ExcludedCategoryBackupItem[];
  filteredAdsCount?: number;
  filteredRefurbishedCount?: number;
}

export interface MergeSummary {
  viewedTotal: number;
  viewedAdded: number;
  notesTotal: number;
  notesAdded: number;
  eliminatedTotal: number;
  eliminatedAdded: number;
  commentsTotal: number;
  keywordsTotal: number;
  categoriesTotal: number;
  filteredAdsCount: number;
  filteredRefurbishedCount: number;
}

export const isPlainObject = (val: unknown): val is Record<string, unknown> =>
  Boolean(val) && typeof val === 'object' && !Array.isArray(val);

const normalizeViewedRecord = (
  id: string,
  val: ViewedBackupValue,
): Required<ViewedBackupRecord> | null => {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return {
      id,
      title: `İlan #${id}`,
      url: `https://www.sahibinden.com/ilan/${id}/detay`,
      visitedAt: val,
      lastVisitedAt: val,
      firstVisitedAt: val,
      visitCount: 1,
    };
  }
  if (!isPlainObject(val)) return null;
  const last =
    typeof val.lastVisitedAt === 'number'
      ? val.lastVisitedAt
      : typeof val.visitedAt === 'number'
        ? val.visitedAt
        : Date.now();
  const first =
    typeof val.firstVisitedAt === 'number'
      ? Math.min(val.firstVisitedAt, last)
      : typeof val.visitedAt === 'number'
        ? Math.min(val.visitedAt, last)
        : last;
  const count = typeof val.visitCount === 'number' && val.visitCount > 0 ? val.visitCount : 1;

  return {
    id: typeof val.id === 'string' && val.id ? val.id : id,
    title: typeof val.title === 'string' && val.title ? val.title : `İlan #${id}`,
    url:
      typeof val.url === 'string' && val.url
        ? val.url
        : `https://www.sahibinden.com/ilan/${id}/detay`,
    visitedAt: last,
    lastVisitedAt: last,
    firstVisitedAt: first,
    visitCount: count,
  };
};

export const mergeViewedListings = (
  current: Record<string, ViewedBackupValue>,
  incoming: Record<string, ViewedBackupValue>,
): { merged: Record<string, ViewedBackupValue>; added: number } => {
  const merged: Record<string, ViewedBackupValue> = { ...current };
  let added = 0;

  for (const [id, rawIncoming] of Object.entries(incoming)) {
    const inc = normalizeViewedRecord(id, rawIncoming);
    if (!inc) continue;

    const existingRaw = merged[id];
    const cur = existingRaw !== undefined ? normalizeViewedRecord(id, existingRaw) : null;
    if (!cur) {
      merged[id] = inc;
      added += 1;
      continue;
    }

    const useIncomingMeta = inc.lastVisitedAt >= cur.lastVisitedAt;
    const isFallbackTitle = (t: string) => t === `İlan #${id}`;
    const title =
      useIncomingMeta && !isFallbackTitle(inc.title)
        ? inc.title
        : !isFallbackTitle(cur.title)
          ? cur.title
          : inc.title;

    merged[id] = {
      id,
      title,
      url: useIncomingMeta ? inc.url : cur.url,
      visitedAt: Math.max(cur.lastVisitedAt, inc.lastVisitedAt),
      lastVisitedAt: Math.max(cur.lastVisitedAt, inc.lastVisitedAt),
      firstVisitedAt: Math.min(cur.firstVisitedAt, inc.firstVisitedAt),
      visitCount: Math.max(cur.visitCount, inc.visitCount),
    };
  }

  return { merged, added };
};

export const mergeTimestampedRecords = (
  current: Record<string, TimestampedBackupRecord>,
  incoming: Record<string, TimestampedBackupRecord>,
): { merged: Record<string, TimestampedBackupRecord>; added: number } => {
  const merged: Record<string, TimestampedBackupRecord> = { ...current };
  let added = 0;

  for (const [id, inc] of Object.entries(incoming)) {
    if (!isPlainObject(inc)) continue;
    const cur = merged[id];
    if (!cur || !isPlainObject(cur)) {
      merged[id] = inc;
      added += 1;
      continue;
    }

    const curUpdated =
      typeof cur.updatedAt === 'number'
        ? cur.updatedAt
        : typeof cur.createdAt === 'number'
          ? cur.createdAt
          : 0;
    const incUpdated =
      typeof inc.updatedAt === 'number'
        ? inc.updatedAt
        : typeof inc.createdAt === 'number'
          ? inc.createdAt
          : 0;
    const curCreated = typeof cur.createdAt === 'number' ? cur.createdAt : curUpdated;
    const incCreated = typeof inc.createdAt === 'number' ? inc.createdAt : incUpdated;
    const earliestCreated =
      curCreated && incCreated
        ? Math.min(curCreated, incCreated)
        : curCreated || incCreated || undefined;

    const winner = incUpdated >= curUpdated ? inc : cur;
    merged[id] = {
      ...winner,
      ...(earliestCreated !== undefined ? { createdAt: earliestCreated } : {}),
    };
  }

  return { merged, added };
};

export const mergeExcludedKeywords = (current: string[], incoming: string[]): string[] => {
  const seen = new Set(current.map((k) => k.toLocaleLowerCase('tr-TR')));
  const next = [...current];
  for (const item of incoming) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    const key = trimmed.toLocaleLowerCase('tr-TR');
    if (!trimmed || seen.has(key)) continue;
    seen.add(key);
    next.push(trimmed);
  }
  return next;
};

export const mergeExcludedCategories = (
  current: ExcludedCategoryBackupItem[],
  incoming: ExcludedCategoryBackupItem[],
): ExcludedCategoryBackupItem[] => {
  const seen = new Set(current.map((c) => c.slug));
  const next = [...current];
  for (const item of incoming) {
    if (!isPlainObject(item) || typeof item.slug !== 'string' || typeof item.label !== 'string') {
      continue;
    }
    const slug = item.slug.trim();
    const label = item.label.trim();
    if (!slug || !label || seen.has(slug)) continue;
    seen.add(slug);
    next.push({ label, slug });
  }
  return next;
};

export const mergeBackupData = (
  current: BackupDataPayload,
  incoming: BackupDataPayload,
): { merged: BackupDataPayload; summary: MergeSummary } => {
  const viewed = mergeViewedListings(current.viewedListings, incoming.viewedListings);
  const notes = mergeTimestampedRecords(current.listingNotes, incoming.listingNotes);
  const eliminated = mergeTimestampedRecords(
    current.eliminatedListings,
    incoming.eliminatedListings,
  );
  const comments = mergeTimestampedRecords(current.listingComments, incoming.listingComments);
  const ignoredRefurbishedIds = {
    ...current.ignoredRefurbishedIds,
    ...incoming.ignoredRefurbishedIds,
  };
  const excludedKeywords = mergeExcludedKeywords(
    current.excludedKeywords,
    incoming.excludedKeywords,
  );
  const excludedCategories = mergeExcludedCategories(
    current.excludedCategories,
    incoming.excludedCategories,
  );

  const filteredAdsCount = Math.max(current.filteredAdsCount ?? 0, incoming.filteredAdsCount ?? 0);
  const filteredRefurbishedCount = Math.max(
    current.filteredRefurbishedCount ?? 0,
    incoming.filteredRefurbishedCount ?? 0,
  );

  const merged: BackupDataPayload = {
    viewedListings: viewed.merged,
    listingNotes: notes.merged,
    eliminatedListings: eliminated.merged,
    listingComments: comments.merged,
    ignoredRefurbishedIds,
    excludedKeywords,
    excludedCategories,
    filteredAdsCount,
    filteredRefurbishedCount,
  };

  return {
    merged,
    summary: {
      viewedTotal: Object.keys(merged.viewedListings).length,
      viewedAdded: viewed.added,
      notesTotal: Object.keys(merged.listingNotes).length,
      notesAdded: notes.added,
      eliminatedTotal: Object.keys(merged.eliminatedListings).length,
      eliminatedAdded: eliminated.added,
      commentsTotal: Object.keys(merged.listingComments).length,
      keywordsTotal: merged.excludedKeywords.length,
      categoriesTotal: merged.excludedCategories.length,
      filteredAdsCount,
      filteredRefurbishedCount,
    },
  };
};
