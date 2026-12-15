const IS_DEV_QA = import.meta.env.DEV || import.meta.env.VITE_SM_QA === 'true';
const MENU_OPEN_PANEL_ID = 'sm-open-panel';

interface SidePanelBgApi {
  sidePanel?: {
    open: (options: { windowId: number }) => Promise<void>;
  };
}

export default defineBackground(() => {
  console.log('Sahibinden Manager Background: Aktif');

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
      message.urls.forEach((url: string) => {
        if (typeof url === 'string' && url.startsWith('http')) {
          browser.tabs.create({
            url,
            active: false,
          });
        }
      });
    }
  });
});
