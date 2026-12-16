import type { TimestampedBackupRecord, ViewedBackupValue } from './backupMerge';

export interface OmniboxSuggestionItem {
  content: string;
  description: string;
}

export interface OmniboxSearchSource {
  listingNotes?: Record<string, TimestampedBackupRecord> | null;
  eliminatedListings?: Record<string, TimestampedBackupRecord> | null;
  viewedListings?: Record<string, ViewedBackupValue> | null;
}

export const escapeOmniboxXml = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const toSafeListingUrl = (adId: string, rawUrl?: unknown): string => {
  if (typeof rawUrl === 'string' && rawUrl.startsWith('https://')) {
    return rawUrl;
  }
  return `https://www.sahibinden.com/ilan/${encodeURIComponent(adId)}`;
};

const truncate = (text: string, maxLen = 70): string =>
  text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;

export const buildOmniboxSuggestions = (
  rawQuery: string,
  source: OmniboxSearchSource,
  limit = 6,
): OmniboxSuggestionItem[] => {
  const query = rawQuery.trim().toLocaleLowerCase('tr-TR');
  const results: Array<{ score: number; updatedAt: number; item: OmniboxSuggestionItem }> = [];
  const seenIds = new Set<string>();

  const notes = source.listingNotes ?? {};
  for (const [key, rec] of Object.entries(notes)) {
    const adId = String(rec.adId || key);
    const title = typeof rec.title === 'string' ? rec.title : '';
    const noteText = typeof rec.note === 'string' ? rec.note : '';
    const haystack = `${adId} ${title} ${noteText}`.toLocaleLowerCase('tr-TR');
    if (query && !haystack.includes(query)) continue;

    seenIds.add(adId);
    const label = title ? truncate(title, 52) : `İlan #${adId}`;
    const snippet = noteText ? ` — ${truncate(noteText, 45)}` : '';
    results.push({
      score: 3,
      updatedAt: Number(rec.updatedAt ?? rec.createdAt ?? 0),
      item: {
        content: toSafeListingUrl(adId, rec.url),
        description: `<match>[Not]</match> ${escapeOmniboxXml(label)}<dim>${escapeOmniboxXml(snippet)} (#${escapeOmniboxXml(adId)})</dim>`,
      },
    });
  }

  const eliminated = source.eliminatedListings ?? {};
  for (const [key, rec] of Object.entries(eliminated)) {
    const adId = String(rec.adId || key);
    if (seenIds.has(adId)) continue;
    const title = typeof rec.title === 'string' ? rec.title : '';
    const reason = typeof rec.reason === 'string' ? rec.reason : '';
    const haystack = `${adId} ${title} ${reason}`.toLocaleLowerCase('tr-TR');
    if (query && !haystack.includes(query)) continue;

    seenIds.add(adId);
    const label = title ? truncate(title, 52) : `İlan #${adId}`;
    const snippet = reason ? ` — ${truncate(reason, 45)}` : '';
    results.push({
      score: 2,
      updatedAt: Number(rec.updatedAt ?? rec.createdAt ?? 0),
      item: {
        content: toSafeListingUrl(adId, rec.url),
        description: `<match>[Elendi]</match> ${escapeOmniboxXml(label)}<dim>${escapeOmniboxXml(snippet)} (#${escapeOmniboxXml(adId)})</dim>`,
      },
    });
  }

  const viewed = source.viewedListings ?? {};
  for (const [key, val] of Object.entries(viewed)) {
    const adId = typeof val === 'object' && val !== null && val.id ? String(val.id) : key;
    if (seenIds.has(adId)) continue;
    const title =
      typeof val === 'object' && val !== null && typeof val.title === 'string' ? val.title : '';
    const url = typeof val === 'object' && val !== null ? val.url : undefined;
    const visitedAt =
      typeof val === 'number'
        ? val
        : typeof val === 'object' && val !== null
          ? Number(val.lastVisitedAt ?? val.visitedAt ?? 0)
          : 0;

    const haystack = `${adId} ${title}`.toLocaleLowerCase('tr-TR');
    if (query && !haystack.includes(query)) continue;

    seenIds.add(adId);
    const label = title ? truncate(title, 60) : `İlan #${adId}`;
    results.push({
      score: 1,
      updatedAt: visitedAt,
      item: {
        content: toSafeListingUrl(adId, url),
        description: `<match>[Bakıldı]</match> ${escapeOmniboxXml(label)} <dim>(#${escapeOmniboxXml(adId)})</dim>`,
      },
    });
  }

  results.sort((a, b) => b.score - a.score || b.updatedAt - a.updatedAt);
  return results.slice(0, limit).map((r) => r.item);
};

export const resolveOmniboxUrl = (text: string): string => {
  const trimmed = text.trim();
  if (!trimmed) return 'https://www.sahibinden.com/';
  if (/^https:\/\/([a-z0-9-]+\.)?sahibinden\.com(\/|$)/i.test(trimmed)) {
    return trimmed;
  }
  if (/^\d{6,14}$/.test(trimmed)) {
    return `https://www.sahibinden.com/ilan/${trimmed}`;
  }
  return `https://www.sahibinden.com/kelime-ile-arama?query_text=${encodeURIComponent(trimmed)}`;
};
