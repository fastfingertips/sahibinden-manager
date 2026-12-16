import { buildOmniboxSuggestions, resolveOmniboxUrl } from '../utils/omniboxSearch';
import type { TimestampedBackupRecord, ViewedBackupValue } from '../utils/backupMerge';

const IS_DEV_QA = import.meta.env.DEV || import.meta.env.VITE_SM_QA === 'true';
const MENU_OPEN_PANEL_ID = 'sm-open-panel';

interface SidePanelBgApi {
  sidePanel?: {
    open: (options: { windowId: number }) => Promise<void>;
  };
}

const syncActionBadge = (enabled: boolean | null | undefined) => {
  const actionApi = (
    browser as unknown as {
      action?: {
        setBadgeText: (details: { text: string }) => Promise<void>;
        setBadgeBackgroundColor: (details: { color: string }) => Promise<void>;
      };
    }
  ).action;
  if (!actionApi) return;

  if (enabled === false) {
    void actionApi.setBadgeBackgroundColor({ color: '#dc2626' });
    void actionApi.setBadgeText({ text: 'OFF' });
  } else {
    void actionApi.setBadgeText({ text: '' });
  }
};

export default defineBackground(() => {
  console.log('Sahibinden Manager Background: Aktif');

  void storage.getItem<boolean>('local:isExtensionEnabled').then(syncActionBadge);
  storage.watch<boolean>('local:isExtensionEnabled', syncActionBadge);

  browser.runtime.onInstalled.addListener(() => {
    browser.contextMenus?.removeAll?.().catch(() => undefined);
    browser.contextMenus?.create({
      id: MENU_OPEN_PANEL_ID,
      title: 'Sahibinden Manager Panelini Aç',
      contexts: ['page', 'link'],
      documentUrlPatterns: ['https://*.sahibinden.com/*'],
    });
  });

  browser.contextMenus?.onClicked.addListener((info, tab) => {
    if (info.menuItemId !== MENU_OPEN_PANEL_ID) return;
    const sidePanelApi = (browser as unknown as SidePanelBgApi).sidePanel;
    if (sidePanelApi?.open && typeof tab?.windowId === 'number') {
      void sidePanelApi.open({ windowId: tab.windowId });
    } else {
      void browser.runtime.openOptionsPage();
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

  browser.runtime.onMessage.addListener((message) => {
    if (IS_DEV_QA && message.type === 'SM_DEV_RELOAD') {
      browser.runtime.reload();
      return;
    }
    if (message.type === 'DOWNLOAD_IMAGE' && message.url) {
      browser.downloads.download({
        url: message.url,
        filename: message.filename || `sahibinden_${Date.now()}.jpg`,
        saveAs: false,
      });
    } else if (message.type === 'OPEN_TABS' && Array.isArray(message.urls)) {
      const validUrls: string[] = message.urls.filter(
        (url: unknown): url is string => typeof url === 'string' && url.startsWith('http'),
      );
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
  });
});
