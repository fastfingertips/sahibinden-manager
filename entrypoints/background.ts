import { buildOmniboxSuggestions, resolveOmniboxUrl } from '../utils/omniboxSearch';
import {
  extractAdIdFromSelection,
  extractAdIdFromUrl,
  filterAllowedSahibindenUrls,
  isAllowedDownloadUrl,
  isTrustedMessageSender,
  sanitizeDownloadFilename,
} from '../utils/backgroundValidation';
import type { TimestampedBackupRecord, ViewedBackupValue } from '../utils/backupMerge';
import { handleCookieMessage } from '../utils/backgroundCookies';

const IS_DEV_QA = import.meta.env.DEV || import.meta.env.VITE_SM_QA === 'true';
const MENU_OPEN_PANEL_ID = 'sm-open-panel';
const MENU_ELIMINATE_LINK_ID = 'sm-eliminate-link';
const MENU_OPEN_SELECTED_ID = 'sm-open-selected-id';

interface SidePanelBgApi {
  sidePanel?: {
    open: (options: { windowId: number }) => Promise<void>;
  };
}

interface ActionIconApi {
  setIcon?: (details: { path: Record<number, string> }) => Promise<void>;
  setTitle?: (details: { title: string }) => Promise<void>;
  setPopup?: (details: { popup: string }) => Promise<void>;
  setBadgeText?: (details: { text: string }) => Promise<void>;
  setBadgeBackgroundColor?: (details: { color: string }) => Promise<void>;
  onClicked?: {
    addListener: (cb: () => void) => void;
  };
}

const ACTIVE_ICONS: Record<number, string> = {
  16: 'icon/16.png',
  32: 'icon/32.png',
  48: 'icon/48.png',
  96: 'icon/96.png',
  128: 'icon/128.png',
};

const INACTIVE_ICONS: Record<number, string> = {
  16: 'icon/16-inactive.png',
  32: 'icon/32-inactive.png',
  48: 'icon/48-inactive.png',
  96: 'icon/96-inactive.png',
  128: 'icon/128-inactive.png',
};

const isSahibindenPageUrl = (url?: string): boolean =>
  Boolean(url && /^https:\/\/([^/]+\.)?sahibinden\.com(\/|$)/i.test(url));

const getActionApi = (): ActionIconApi | undefined => {
  const b = browser as unknown as {
    action?: ActionIconApi;
    browserAction?: ActionIconApi;
  };
  return b.action ?? b.browserAction;
};

const isCurrentTabSahibinden = async (): Promise<boolean> => {
  try {
    const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
    return isSahibindenPageUrl(activeTab?.url);
  } catch {
    return false;
  }
};

let currentEnabledState = true;
let openSahibindenOnInactiveClick = false;

const syncActionAppearance = async (enabledOverride?: boolean | null) => {
  if (typeof enabledOverride === 'boolean') {
    currentEnabledState = enabledOverride;
  } else if (enabledOverride === null) {
    currentEnabledState = true;
  }

  const actionApi = getActionApi();
  if (!actionApi) return;

  const isSahibindenActive = await isCurrentTabSahibinden();

  const isActive = currentEnabledState && isSahibindenActive;
  void actionApi.setIcon?.({ path: isActive ? ACTIVE_ICONS : INACTIVE_ICONS });

  const shouldBypassPopup = openSahibindenOnInactiveClick && !isSahibindenActive;
  void actionApi.setPopup?.({ popup: shouldBypassPopup ? '' : 'popup.html' });

  if (!currentEnabledState) {
    void actionApi.setTitle?.({ title: 'Sahibinden Manager (Devre Dışı)' });
    void actionApi.setBadgeBackgroundColor?.({ color: '#dc2626' });
    void actionApi.setBadgeText?.({ text: 'OFF' });
  } else if (!isSahibindenActive) {
    void actionApi.setTitle?.({ title: 'Sahibinden Manager (Kapsam Dışı)' });
    void actionApi.setBadgeText?.({ text: '' });
  } else {
    void actionApi.setTitle?.({ title: 'Sahibinden Manager (Aktif)' });
    void actionApi.setBadgeText?.({ text: '' });
  }
};

export default defineBackground(() => {
  console.log('Sahibinden Manager Background: Aktif');

  void Promise.all([
    storage.getItem<boolean>('local:isExtensionEnabled'),
    storage.getItem<boolean>('local:openSahibindenOnInactiveIconClick'),
  ]).then(([enabled, openInactive]) => {
    openSahibindenOnInactiveClick = openInactive === true;
    void syncActionAppearance(enabled !== false);
  });
  storage.watch<boolean>('local:isExtensionEnabled', (newVal) => {
    void syncActionAppearance(newVal !== false);
  });
  storage.watch<boolean>('local:openSahibindenOnInactiveIconClick', (newVal) => {
    openSahibindenOnInactiveClick = newVal === true;
    void syncActionAppearance();
  });

  getActionApi()?.onClicked?.addListener(() => {
    void browser.tabs.create({ url: 'https://www.sahibinden.com/', active: true });
  });

  browser.tabs?.onActivated.addListener(() => {
    void syncActionAppearance();
  });

  browser.tabs?.onUpdated.addListener((_tabId, changeInfo, tab) => {
    if (tab.active && (changeInfo.url !== undefined || changeInfo.status === 'complete')) {
      void syncActionAppearance();
    }
  });

  browser.windows?.onFocusChanged.addListener((windowId) => {
    if (windowId !== browser.windows.WINDOW_ID_NONE) {
      void syncActionAppearance();
    }
  });

  browser.runtime.onInstalled.addListener(() => {
    browser.contextMenus?.removeAll?.().catch(() => undefined);
    browser.contextMenus?.create({
      id: MENU_OPEN_PANEL_ID,
      title: 'Sahibinden Manager Panelini Aç',
      contexts: ['page', 'link'],
      documentUrlPatterns: ['https://*.sahibinden.com/*'],
    });
    browser.contextMenus?.create({
      id: MENU_ELIMINATE_LINK_ID,
      title: 'Sahibinden Manager: İlanı Ele',
      contexts: ['link'],
      documentUrlPatterns: ['https://*.sahibinden.com/*'],
      targetUrlPatterns: ['https://*.sahibinden.com/ilan/*'],
    });
    browser.contextMenus?.create({
      id: MENU_OPEN_SELECTED_ID,
      title: 'Sahibinden Manager: Seçili İlan No ile Aç',
      contexts: ['selection'],
      documentUrlPatterns: ['https://*.sahibinden.com/*'],
    });
  });

  browser.contextMenus?.onClicked.addListener((info, tab) => {
    if (info.menuItemId === MENU_OPEN_PANEL_ID) {
      const sidePanelApi = (browser as unknown as SidePanelBgApi).sidePanel;
      if (sidePanelApi?.open && typeof tab?.windowId === 'number') {
        void sidePanelApi.open({ windowId: tab.windowId });
      } else {
        void browser.runtime.openOptionsPage();
      }
      return;
    }

    if (info.menuItemId === MENU_ELIMINATE_LINK_ID) {
      const adId = extractAdIdFromUrl(info.linkUrl);
      if (!adId) return;
      void (async () => {
        const existing =
          (await storage.getItem<Record<string, TimestampedBackupRecord>>(
            'local:eliminated-listings',
          )) ?? {};
        if (!existing[adId]) {
          const now = Date.now();
          existing[adId] = {
            adId,
            reason: '',
            createdAt: now,
            updatedAt: now,
            url: info.linkUrl,
          };
          await storage.setItem('local:eliminated-listings', existing);
        }
      })();
      return;
    }

    if (info.menuItemId === MENU_OPEN_SELECTED_ID) {
      const adId = extractAdIdFromSelection(info.selectionText);
      if (!adId) return;
      void browser.tabs.create({
        url: `https://www.sahibinden.com/ilan/${adId}`,
        active: true,
      });
    }
  });

  browser.commands?.onCommand.addListener((command) => {
    if (command !== 'open-side-panel') return;
    browser.windows.getCurrent().then((win) => {
      const sidePanelApi = (browser as unknown as SidePanelBgApi).sidePanel;
      if (sidePanelApi?.open && typeof win.id === 'number') {
        void sidePanelApi.open({ windowId: win.id });
      } else {
        void browser.runtime.openOptionsPage();
      }
    });
  });

  if (browser.omnibox) {
    browser.omnibox.setDefaultSuggestion({
      description: 'Sahibinden Manager: Kayıtlı not, elenen veya ziyaret edilen ilanlarda ara',
    });

    browser.omnibox.onInputChanged.addListener((text, suggest) => {
      void (async () => {
        const [listingNotes, eliminatedListings, viewedListings] = await Promise.all([
          storage.getItem<Record<string, TimestampedBackupRecord>>('local:listing-notes'),
          storage.getItem<Record<string, TimestampedBackupRecord>>('local:eliminated-listings'),
          storage.getItem<Record<string, ViewedBackupValue>>('local:viewed-listings'),
        ]);
        suggest(
          buildOmniboxSuggestions(text, {
            listingNotes,
            eliminatedListings,
            viewedListings,
          }),
        );
      })();
    });

    browser.omnibox.onInputEntered.addListener((text, disposition) => {
      const url = resolveOmniboxUrl(text);
      if (disposition === 'newForegroundTab') {
        void browser.tabs.create({ url, active: true });
      } else if (disposition === 'newBackgroundTab') {
        void browser.tabs.create({ url, active: false });
      } else {
        void browser.tabs.update({ url });
      }
    });
  }

  browser.runtime.onMessage.addListener((message: unknown, sender, sendResponse) => {
    if (!isTrustedMessageSender(sender, browser.runtime.id)) return false;
    if (!message || typeof message !== 'object') return false;
    const msg = message as Record<string, unknown>;

    const cookieResult = handleCookieMessage(msg, sendResponse);
    if (cookieResult !== undefined) return cookieResult;

    if (IS_DEV_QA && msg.type === 'SM_DEV_RELOAD') {
      browser.runtime.reload();
      return;
    }
    if (msg.type === 'DOWNLOAD_IMAGE' && isAllowedDownloadUrl(msg.url)) {
      browser.downloads.download({
        url: msg.url,
        filename: sanitizeDownloadFilename(msg.filename),
        saveAs: false,
      });
    } else if (msg.type === 'OPEN_TABS') {
      const validUrls = filterAllowedSahibindenUrls(msg.urls);
      if (validUrls.length === 0) return;

      void (async () => {
        const createdTabs = await Promise.all(
          validUrls.map((url: string) => browser.tabs.create({ url, active: false })),
        );
        const tabIds = createdTabs
          .map((t) => t.id)
          .filter((id): id is number => typeof id === 'number');

        if (tabIds.length > 1 && typeof browser.tabs.group === 'function') {
          try {
            const nonEmptyTabIds = tabIds as [number, ...number[]];
            const groupId = (await browser.tabs.group({
              tabIds: nonEmptyTabIds,
            })) as unknown as number;
            const tabGroupsApi = (
              browser as unknown as {
                tabGroups?: {
                  update: (
                    id: number,
                    props: { title?: string; color?: string },
                  ) => Promise<unknown>;
                };
              }
            ).tabGroups;
            await tabGroupsApi?.update(groupId, { title: 'Sahibinden', color: 'yellow' });
          } catch {
            // Sekme grubu desteklenmiyorsa normal sekmeler açık kalır
          }
        }
      })();
    }
    return false;
  });
});
