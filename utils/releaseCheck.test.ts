import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  compareSemver,
  normalizeVersion,
  checkLatestRelease,
  RELEASE_CACHE_TTL_MS,
} from './releaseCheck';

const storageMock = vi.hoisted(() => ({
  getItem: vi.fn(),
  setItem: vi.fn(),
}));

vi.stubGlobal('storage', storageMock);

describe('releaseCheck', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it('normalizes version strings with leading v or prerelease suffix', () => {
    expect(normalizeVersion('v1.1.104')).toBe('1.1.104');
    expect(normalizeVersion(' 1.2.0-beta.1 ')).toBe('1.2.0');
  });

  it('compares semantic versions accurately', () => {
    expect(compareSemver('1.1.105', '1.1.104')).toBe(1);
    expect(compareSemver('v1.2.0', '1.1.999')).toBe(1);
    expect(compareSemver('1.1.104', 'v1.1.104')).toBe(0);
    expect(compareSemver('1.1.103', '1.1.104')).toBe(-1);
  });

  it('returns cached release without fetching when within TTL', async () => {
    const now = 1_000_000_000;
    storageMock.getItem.mockResolvedValue({
      latestVersion: '1.1.105',
      releaseUrl: 'https://github.com/fastfingertips/sahibinden-manager/releases/tag/v1.1.105',
      checkedAt: now - RELEASE_CACHE_TTL_MS + 1000,
    });
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const result = await checkLatestRelease('1.1.104', { now });
    expect(result.hasUpdate).toBe(true);
    expect(result.latestVersion).toBe('1.1.105');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('fetches GitHub release when forced or cache expired', async () => {
    const now = 2_000_000_000;
    storageMock.getItem.mockResolvedValue(null);
    storageMock.setItem.mockResolvedValue(undefined);
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          tag_name: 'v1.1.106',
          html_url: 'https://github.com/fastfingertips/sahibinden-manager/releases/tag/v1.1.106',
        }),
        { status: 200 },
      ),
    );

    const result = await checkLatestRelease('1.1.104', { force: true, now });
    expect(result.hasUpdate).toBe(true);
    expect(result.latestVersion).toBe('1.1.106');
    expect(storageMock.setItem).toHaveBeenCalledTimes(1);
  });
});
