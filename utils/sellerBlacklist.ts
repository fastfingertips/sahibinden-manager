export interface BlockedSellerEntry {
  key: string;
  name: string;
  blockedAt: number;
}

export type BlockedSellerStore = Record<string, BlockedSellerEntry>;

export const normalizeSellerName = (name: string): string =>
  name.toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ').trim();

export const extractSellerKeyFromUrl = (rawUrl?: string | null): string | null => {
  if (!rawUrl) return null;
  try {
    const url = new URL(rawUrl, 'https://www.sahibinden.com');
    const host = url.hostname.toLowerCase();
    if (
      host.endsWith('.sahibinden.com') &&
      host !== 'www.sahibinden.com' &&
      host !== 'secure.sahibinden.com'
    ) {
      const sub = host.replace('.sahibinden.com', '');
      if (sub) return `store:${sub}`;
    }
    const match = url.pathname.match(
      /\/emlak-ofisi\/([^/?#]+)|\/galeri\/([^/?#]+)|\/magaza\/([^/?#]+)/i,
    );
    const slug = match?.[1] ?? match?.[2] ?? match?.[3];
    if (slug) return `slug:${slug.toLowerCase()}`;
  } catch {
    return null;
  }
  return null;
};

export const isSellerBlocked = (
  blacklist: BlockedSellerStore,
  candidates: Array<string | null | undefined>,
): boolean => {
  for (const cand of candidates) {
    if (!cand) continue;
    if (blacklist[cand]) return true;
    const norm = `name:${normalizeSellerName(cand)}`;
    if (blacklist[norm]) return true;
  }
  return false;
};
