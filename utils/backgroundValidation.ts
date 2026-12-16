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
