import type { BACKUP_SETTING_KEYS } from './backup';

export type BackupSettingKey = (typeof BACKUP_SETTING_KEYS)[number];

/**
 * Clean, non-intrusive default settings shared across popup, options, and reset flow.
 */
export const DEFAULT_SETTINGS: Record<BackupSettingKey, boolean | number | string | string[]> = {
  'local:isExtensionEnabled': true,
  'local:isFullGridEnabled': true,
  'local:compactViewMode': 'normal',
  'local:hidden-search-columns': [],
  'local:sm-downloader-enabled': true,
  'local:isVisitedHighlightEnabled': true,
  'local:isVisitedLastBadgeEnabled': true,
  'local:isVisitedFirstBadgeEnabled': false,
  'local:isVisitedCommentBadgeEnabled': true,
  'local:isUnvisitedOpenerEnabled': true,
  'local:unvisitedOpenerCount': 5,
  'local:isUnvisitedOpenerShortcutEnabled': true,
  'local:isUnvisitedOpenerButtonEnabled': true,
  'local:isNotesEnabled': true,
  'local:isPriceHistoryEnabled': true,
  'local:isLocalPriceTrackingEnabled': true,
  'local:isHideEliminatedEnabled': false,
  'local:isHideVisitedEnabled': false,
  'local:isHideRefurbishedEnabled': false,
  'local:isHideAdsEnabled': true,
  'local:isAutoExpandQnAEnabled': true,
  'local:isKeyboardNavEnabled': true,
  'local:isKeyboardNewTabEnabled': false,
  'local:isEliminatedHighlightEnabled': true,
  'local:isCompactParamGuvendeEnabled': true,
  'local:isPriceHeatmapEnabled': false,
  'local:isMarketStatsEnabled': true,
  'local:isRealEstateCalcEnabled': true,
  'local:isConsistencyCheckEnabled': true,
  'local:isHousingRangeEnabled': true,
  'local:excluded-locations': [],
  'local:isCurrencyOverlayEnabled': false,
  'local:currencyOverlayTarget': 'USD',
  'local:isSellerBlacklistEnabled': true,
  'local:isQuickPreviewEnabled': true,
  'local:openSahibindenOnInactiveIconClick': false,
  'local:isAutoPaging50Enabled': false,
  'local:isDarkThemeEnabled': false,
  'local:isMessageShieldEnabled': true,
};

export const resetSettingsToDefaults = async (): Promise<void> => {
  await Promise.all(
    Object.entries(DEFAULT_SETTINGS).map(([key, value]) =>
      storage.setItem(key as BackupSettingKey, value),
    ),
  );
};
