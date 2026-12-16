const ALLOWED_IMAGE_HOST_SUFFIXES = ['shbdn.com', 'sahibinden.com'] as const;

const hasAllowedHostSuffix = (hostname: string, suffixes: readonly string[]): boolean => {
  const lower = hostname.toLowerCase();
  return suffixes.some((suffix) => lower === suffix || lower.endsWith(`.${suffix}`));
};

export const isAllowedDownloadUrl = (rawUrl: unknown): rawUrl is string => {
  if (typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      hasAllowedHostSuffix(parsed.hostname, ALLOWED_IMAGE_HOST_SUFFIXES)
    );
  } catch {
    return false;
  }
};

export const sanitizeDownloadFilename = (rawFilename: unknown): string => {
  const fallback = `sahibinden_${Date.now()}.jpg`;
  if (typeof rawFilename !== 'string') return fallback;

  const segments = rawFilename
    .replace(/\\/g, '/')
    .split('/')
    .map((seg) =>
      Array.from(seg.replace(/[<>:"|?*]/g, '_'), (ch) => (ch.charCodeAt(0) < 32 ? '_' : ch))
        .join('')
        .replace(/^\.+/, '')
        .trim(),
    )
    .filter((seg) => seg.length > 0 && seg !== '.' && seg !== '..');

  if (segments.length === 0) return fallback;
  return segments.join('/');
};

export const filterAllowedSahibindenUrls = (rawUrls: unknown): string[] => {
  if (!Array.isArray(rawUrls)) return [];
  const valid: string[] = [];
  for (const item of rawUrls) {
    if (typeof item !== 'string') continue;
    try {
      const parsed = new URL(item);
      if (
        parsed.protocol === 'https:' &&
        hasAllowedHostSuffix(parsed.hostname, ['sahibinden.com'])
      ) {
        valid.push(parsed.toString());
      }
    } catch {
      // Geçersiz URL yok sayılır
    }
  }
  return valid;
};

export interface SenderInfoLike {
  id?: string;
  url?: string;
  origin?: string;
}

export const isTrustedMessageSender = (
  sender: SenderInfoLike | undefined,
  extensionId: string | undefined,
): boolean => {
  if (!sender || !extensionId || sender.id !== extensionId) return false;
  const candidate = sender.origin || sender.url || '';
  if (!candidate) return true;
  if (candidate.startsWith('chrome-extension://') || candidate.startsWith('moz-extension://')) {
    return true;
  }
  try {
    const parsed = new URL(candidate);
    return (
      parsed.protocol === 'https:' && hasAllowedHostSuffix(parsed.hostname, ['sahibinden.com'])
    );
  } catch {
    return false;
  }
};

export const extractAdIdFromUrl = (rawUrl: unknown): string | null => {
  if (typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol !== 'https:' ||
      !hasAllowedHostSuffix(parsed.hostname, ['sahibinden.com'])
    ) {
      return null;
    }
    const match =
      parsed.pathname.match(/\/ilan\/(?:[^/]*-)?(\d{6,14})(?:\/|$)/i) ||
      parsed.pathname.match(/(\d{7,14})(?:\/detay|\/|$)/i);
    return match ? match[1] : null;
  } catch {
    return null;
  }
};

export const extractAdIdFromSelection = (rawSelection: unknown): string | null => {
  if (typeof rawSelection !== 'string') return null;
  const match = rawSelection.trim().match(/^\s*#?(\d{6,14})\s*$/);
  return match ? match[1] : null;
};
