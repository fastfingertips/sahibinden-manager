import { describe, expect, it } from 'vitest';
import { BACKUP_SETTING_KEYS } from './backup';
import { DEFAULT_SETTINGS } from './defaultSettings';

describe('utils/defaultSettings', () => {
  it('defines a default value for every backup setting key', () => {
    const defaultKeys = Object.keys(DEFAULT_SETTINGS).sort();
    const backupKeys = [...BACKUP_SETTING_KEYS].sort();
    expect(defaultKeys).toEqual(backupKeys);
  });

  it('uses clean non-intrusive defaults', () => {
    expect(DEFAULT_SETTINGS['local:isExtensionEnabled']).toBe(true);
    expect(DEFAULT_SETTINGS['local:compactViewMode']).toBe('normal');
    expect(DEFAULT_SETTINGS['local:hidden-search-columns']).toEqual([]);
    expect(DEFAULT_SETTINGS['local:isPriceHeatmapEnabled']).toBe(false);
    expect(DEFAULT_SETTINGS['local:isVisitedFirstBadgeEnabled']).toBe(false);
    expect(DEFAULT_SETTINGS['local:isHideEliminatedEnabled']).toBe(false);
    expect(DEFAULT_SETTINGS['local:isHideVisitedEnabled']).toBe(false);
    expect(DEFAULT_SETTINGS['local:isHideRefurbishedEnabled']).toBe(false);
    expect(DEFAULT_SETTINGS['local:isHideAdsEnabled']).toBe(false);
  });
});
