import type { SiteStorageEntry } from '@/utils/siteData';

const readStorageArea = (
  area: 'localStorage' | 'sessionStorage',
  store: Storage,
): SiteStorageEntry[] => {
  const out: SiteStorageEntry[] = [];
  for (let i = 0; i < store.length; i += 1) {
    const key = store.key(i);
    if (!key) continue;
    out.push({ area, key, value: store.getItem(key) ?? '' });
  }
  return out;
};

export const initSiteStorageBridge = (): void => {
  browser.runtime.onMessage.addListener((message: unknown, _sender, sendResponse) => {
    if (!message || typeof message !== 'object') return false;
    const msg = message as {
      type?: string;
      area?: 'localStorage' | 'sessionStorage';
      key?: string;
      value?: string;
    };

    if (msg.type === 'SM_SITE_STORAGE_LIST') {
      const items = [
        ...readStorageArea('localStorage', window.localStorage),
        ...readStorageArea('sessionStorage', window.sessionStorage),
      ].sort((a, b) => a.key.localeCompare(b.key));
      sendResponse({ ok: true, items });
      return true;
    }

    if (msg.type === 'SM_SITE_STORAGE_SET' && msg.area && msg.key) {
      const store = msg.area === 'sessionStorage' ? window.sessionStorage : window.localStorage;
      store.setItem(msg.key, msg.value ?? '');
      sendResponse({ ok: true });
      return true;
    }

    if (msg.type === 'SM_SITE_STORAGE_REMOVE' && msg.area && msg.key) {
      const store = msg.area === 'sessionStorage' ? window.sessionStorage : window.localStorage;
      store.removeItem(msg.key);
      sendResponse({ ok: true });
      return true;
    }

    return false;
  });
};
