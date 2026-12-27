import {
  isPlainObject,
  mergeBackupData,
  type BackupDataPayload,
  type ExcludedCategoryBackupItem,
  type MergeSummary,
  type TimestampedBackupRecord,
  type ViewedBackupValue,
} from './backupMerge';

export * from './backupMerge';

export type BackupSettingsPayload = Record<string, unknown>;

export interface SahibindenManagerBackup {
  schemaVersion: 1;
  app: 'sahibinden-manager';
  appVersion: string;
  exportedAt: number;
  data: BackupDataPayload;
  settings: BackupSettingsPayload;
}

export const BACKUP_SETTING_KEYS = [
  'local:isExtensionEnabled',
  'local:isFullGridEnabled',
  'local:compactViewMode',
  'local:hidden-search-columns',
  'local:sm-downloader-enabled',
  'local:isVisitedHighlightEnabled',
  'local:isVisitedLastBadgeEnabled',
  'local:isVisitedFirstBadgeEnabled',
  'local:isVisitedCommentBadgeEnabled',
  'local:isUnvisitedOpenerEnabled',
  'local:unvisitedOpenerCount',
  'local:isUnvisitedOpenerShortcutEnabled',
  'local:isUnvisitedOpenerButtonEnabled',
  'local:isNotesEnabled',
  'local:isPriceHistoryEnabled',
  'local:isLocalPriceTrackingEnabled',
  'local:isHideEliminatedEnabled',
  'local:isHideVisitedEnabled',
  'local:isHideRefurbishedEnabled',
  'local:isHideAdsEnabled',
  'local:isAutoExpandQnAEnabled',
  'local:isKeyboardNavEnabled',
  'local:isKeyboardNewTabEnabled',
  'local:isEliminatedHighlightEnabled',
  'local:isCompactParamGuvendeEnabled',
  'local:isPriceHeatmapEnabled',
  'local:isMarketStatsEnabled',
  'local:isRealEstateCalcEnabled',
  'local:isConsistencyCheckEnabled',
  'local:isHousingRangeEnabled',
  'local:excluded-locations',
  'local:isCurrencyOverlayEnabled',
  'local:currencyOverlayTarget',
  'local:isSellerBlacklistEnabled',
  'local:isQuickPreviewEnabled',
  'local:openSahibindenOnInactiveIconClick',
  'local:isAutoPaging50Enabled',
  'local:isDarkThemeEnabled',
  'local:isMessageShieldEnabled',
] as const;

export const parseBackupJson = (rawText: string): SahibindenManagerBackup => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Geçersiz JSON dosyası.');
  }

  if (
    !isPlainObject(parsed) ||
    parsed.app !== 'sahibinden-manager' ||
    !isPlainObject(parsed.data)
  ) {
    throw new Error('Bu dosya geçerli bir Sahibinden Manager yedeği değil.');
  }

  const rawData = parsed.data;
  const data: BackupDataPayload = {
    viewedListings: isPlainObject(rawData.viewedListings)
      ? (rawData.viewedListings as Record<string, ViewedBackupValue>)
      : {},
    listingNotes: isPlainObject(rawData.listingNotes)
      ? (rawData.listingNotes as Record<string, TimestampedBackupRecord>)
      : {},
    eliminatedListings: isPlainObject(rawData.eliminatedListings)
      ? (rawData.eliminatedListings as Record<string, TimestampedBackupRecord>)
      : {},
    listingComments: isPlainObject(rawData.listingComments)
      ? (rawData.listingComments as Record<string, TimestampedBackupRecord>)
      : {},
    ignoredRefurbishedIds: isPlainObject(rawData.ignoredRefurbishedIds)
      ? (rawData.ignoredRefurbishedIds as Record<string, boolean>)
      : {},
    excludedKeywords: Array.isArray(rawData.excludedKeywords)
      ? (rawData.excludedKeywords as string[])
      : [],
    excludedCategories: Array.isArray(rawData.excludedCategories)
      ? (rawData.excludedCategories as ExcludedCategoryBackupItem[])
      : [],
    filteredAdsCount:
      typeof rawData.filteredAdsCount === 'number' &&
      Number.isFinite(rawData.filteredAdsCount) &&
      rawData.filteredAdsCount >= 0
        ? rawData.filteredAdsCount
        : 0,
    filteredRefurbishedCount:
      typeof rawData.filteredRefurbishedCount === 'number' &&
      Number.isFinite(rawData.filteredRefurbishedCount) &&
      rawData.filteredRefurbishedCount >= 0
        ? rawData.filteredRefurbishedCount
        : 0,
  };

  const settings = isPlainObject(parsed.settings) ? parsed.settings : {};

  return {
    schemaVersion: 1,
    app: 'sahibinden-manager',
    appVersion: typeof parsed.appVersion === 'string' ? parsed.appVersion : '1.0.0',
    exportedAt: typeof parsed.exportedAt === 'number' ? parsed.exportedAt : Date.now(),
    data,
    settings,
  };
};

export const readCurrentBackupData = async (): Promise<BackupDataPayload> => {
  const [
    viewedListings,
    listingNotes,
    eliminatedListings,
    listingComments,
    ignoredRefurbishedIds,
    excludedKeywords,
    excludedCategories,
    filteredAdsCount,
    filteredRefurbishedCount,
  ] = await Promise.all([
    storage.getItem<Record<string, ViewedBackupValue>>('local:viewed-listings'),
    storage.getItem<Record<string, TimestampedBackupRecord>>('local:listing-notes'),
    storage.getItem<Record<string, TimestampedBackupRecord>>('local:eliminated-listings'),
    storage.getItem<Record<string, TimestampedBackupRecord>>('local:listing-comments'),
    storage.getItem<Record<string, boolean>>('local:ignored-refurbished-ids'),
    storage.getItem<string[]>('local:excluded-keywords'),
    storage.getItem<ExcludedCategoryBackupItem[]>('local:excluded-categories'),
    storage.getItem<number>('local:filtered-ads-count'),
    storage.getItem<number>('local:filtered-yepy-count'),
  ]);

  return {
    viewedListings: viewedListings || {},
    listingNotes: listingNotes || {},
    eliminatedListings: eliminatedListings || {},
    listingComments: listingComments || {},
    ignoredRefurbishedIds: ignoredRefurbishedIds || {},
    excludedKeywords: Array.isArray(excludedKeywords) ? excludedKeywords : [],
    excludedCategories: Array.isArray(excludedCategories) ? excludedCategories : [],
    filteredAdsCount: typeof filteredAdsCount === 'number' ? filteredAdsCount : 0,
    filteredRefurbishedCount:
      typeof filteredRefurbishedCount === 'number' ? filteredRefurbishedCount : 0,
  };
};

export const exportAllStorageBackup = async (): Promise<SahibindenManagerBackup> => {
  const data = await readCurrentBackupData();
  const settingValues = await Promise.all(
    BACKUP_SETTING_KEYS.map(async (key) => [key, await storage.getItem(key)] as const),
  );
  const settings: BackupSettingsPayload = {};
  for (const [key, val] of settingValues) {
    if (val !== null && val !== undefined) {
      settings[key] = val;
    }
  }

  return {
    schemaVersion: 1,
    app: 'sahibinden-manager',
    appVersion: browser.runtime.getManifest().version || '1.0.0',
    exportedAt: Date.now(),
    data,
    settings,
  };
};

export const importBackupsIntoStorage = async (
  backups: SahibindenManagerBackup[],
  options: { mode: 'merge' | 'replace'; includeSettings: boolean },
): Promise<MergeSummary> => {
  let targetData: BackupDataPayload =
    options.mode === 'replace'
      ? {
          viewedListings: {},
          listingNotes: {},
          eliminatedListings: {},
          listingComments: {},
          ignoredRefurbishedIds: {},
          excludedKeywords: [],
          excludedCategories: [],
          filteredAdsCount: 0,
          filteredRefurbishedCount: 0,
        }
      : await readCurrentBackupData();

  let lastSummary: MergeSummary = {
    viewedTotal: Object.keys(targetData.viewedListings).length,
    viewedAdded: 0,
    notesTotal: Object.keys(targetData.listingNotes).length,
    notesAdded: 0,
    eliminatedTotal: Object.keys(targetData.eliminatedListings).length,
    eliminatedAdded: 0,
    commentsTotal: Object.keys(targetData.listingComments).length,
    keywordsTotal: targetData.excludedKeywords.length,
    categoriesTotal: targetData.excludedCategories.length,
    filteredAdsCount: targetData.filteredAdsCount ?? 0,
    filteredRefurbishedCount: targetData.filteredRefurbishedCount ?? 0,
  };

  let totalViewedAdded = 0;
  let totalNotesAdded = 0;
  let totalEliminatedAdded = 0;

  for (const backup of backups) {
    const { merged, summary } = mergeBackupData(targetData, backup.data);
    targetData = merged;
    totalViewedAdded += summary.viewedAdded;
    totalNotesAdded += summary.notesAdded;
    totalEliminatedAdded += summary.eliminatedAdded;
    lastSummary = {
      ...summary,
      viewedAdded: totalViewedAdded,
      notesAdded: totalNotesAdded,
      eliminatedAdded: totalEliminatedAdded,
    };
  }

  await Promise.all([
    storage.setItem('local:viewed-listings', targetData.viewedListings),
    storage.setItem('local:listing-notes', targetData.listingNotes),
    storage.setItem('local:eliminated-listings', targetData.eliminatedListings),
    storage.setItem('local:listing-comments', targetData.listingComments),
    storage.setItem('local:ignored-refurbished-ids', targetData.ignoredRefurbishedIds),
    storage.setItem('local:excluded-keywords', targetData.excludedKeywords),
    storage.setItem('local:excluded-categories', targetData.excludedCategories),
    storage.setItem('local:filtered-ads-count', targetData.filteredAdsCount ?? 0),
    storage.setItem('local:filtered-yepy-count', targetData.filteredRefurbishedCount ?? 0),
  ]);

  if (options.includeSettings && backups.length > 0) {
    const mergedSettings = Object.assign({}, ...backups.map((b) => b.settings));
    const validKeySet = new Set<string>(BACKUP_SETTING_KEYS);
    await Promise.all(
      Object.entries(mergedSettings)
        .filter(([key]) => validKeySet.has(key))
        .map(([key, val]) => storage.setItem(key as `local:${string}`, val)),
    );
  }

  return lastSummary;
};
