export const GITHUB_RELEASES_API =
  'https://api.github.com/repos/fastfingertips/sahibinden-manager/releases/latest';
export const GITHUB_RELEASES_PAGE =
  'https://github.com/fastfingertips/sahibinden-manager/releases/latest';
export const RELEASE_CHECK_CACHE_KEY = 'local:release-check-cache';
export const RELEASE_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

export interface ReleaseCheckResult {
  currentVersion: string;
  latestVersion: string | null;
  releaseUrl: string;
  hasUpdate: boolean;
  checkedAt: number;
  error?: string;
}

interface CachedReleasePayload {
  latestVersion: string;
  releaseUrl: string;
  checkedAt: number;
}

export const normalizeVersion = (version: string): string =>
  version.trim().replace(/^v/i, '').split('-')[0] || '0.0.0';

/**
 * Returns 1 if `a > b`, -1 if `a < b`, 0 if equal.
 */
export const compareSemver = (a: string, b: string): -1 | 0 | 1 => {
  const partsA = normalizeVersion(a)
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  const partsB = normalizeVersion(b)
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < len; i += 1) {
    const valA = partsA[i] ?? 0;
    const valB = partsB[i] ?? 0;
    if (valA > valB) return 1;
    if (valA < valB) return -1;
  }
  return 0;
};

const buildResult = (
  currentVersion: string,
  latestVersion: string | null,
  releaseUrl: string,
  checkedAt: number,
  error?: string,
): ReleaseCheckResult => {
  const normalizedCurrent = normalizeVersion(currentVersion);
  const normalizedLatest = latestVersion ? normalizeVersion(latestVersion) : null;
  const hasUpdate = Boolean(
    normalizedLatest && compareSemver(normalizedLatest, normalizedCurrent) === 1,
  );
  return {
    currentVersion: normalizedCurrent,
    latestVersion: normalizedLatest,
    releaseUrl: releaseUrl || GITHUB_RELEASES_PAGE,
    hasUpdate,
    checkedAt,
    ...(error ? { error } : {}),
  };
};

export const checkLatestRelease = async (
  currentVersion: string,
  options: { force?: boolean; now?: number } = {},
): Promise<ReleaseCheckResult> => {
  const now = options.now ?? Date.now();

  if (!options.force) {
    try {
      const cached = await storage.getItem<CachedReleasePayload>(RELEASE_CHECK_CACHE_KEY);
      if (
        cached &&
        typeof cached.latestVersion === 'string' &&
        typeof cached.checkedAt === 'number' &&
        now - cached.checkedAt < RELEASE_CACHE_TTL_MS
      ) {
        return buildResult(
          currentVersion,
          cached.latestVersion,
          cached.releaseUrl,
          cached.checkedAt,
        );
      }
    } catch {
      // Cache read failure should not block checking.
    }
  }

  try {
    const response = await fetch(GITHUB_RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) {
      return buildResult(
        currentVersion,
        null,
        GITHUB_RELEASES_PAGE,
        now,
        `GitHub yanıt hatası (${response.status})`,
      );
    }
    const data = (await response.json()) as { tag_name?: string; html_url?: string };
    const latestVersion = typeof data.tag_name === 'string' ? normalizeVersion(data.tag_name) : '';
    const releaseUrl =
      typeof data.html_url === 'string' && data.html_url.startsWith('https://')
        ? data.html_url
        : GITHUB_RELEASES_PAGE;

    if (!latestVersion) {
      return buildResult(
        currentVersion,
        null,
        GITHUB_RELEASES_PAGE,
        now,
        'Sürüm bilgisi okunamadı',
      );
    }

    try {
      await storage.setItem<CachedReleasePayload>(RELEASE_CHECK_CACHE_KEY, {
        latestVersion,
        releaseUrl,
        checkedAt: now,
      });
    } catch {
      // Ignore cache write errors.
    }

    return buildResult(currentVersion, latestVersion, releaseUrl, now);
  } catch {
    return buildResult(currentVersion, null, GITHUB_RELEASES_PAGE, now, 'Bağlantı kurulamadı');
  }
};
