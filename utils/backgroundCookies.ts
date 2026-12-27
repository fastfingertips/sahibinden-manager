import { buildCookieUrl, isSahibindenCookieDomain, type SiteCookieItem } from './siteData';

export const handleCookieMessage = (
  msg: Record<string, unknown>,
  sendResponse: (response: unknown) => void,
): boolean | undefined => {
  if (msg.type === 'SM_COOKIES_LIST') {
    void (async () => {
      const list = (await browser.cookies?.getAll({ domain: 'sahibinden.com' })) ?? [];
      const cookies: SiteCookieItem[] = list
        .map((c) => ({
          name: c.name,
          value: c.value,
          domain: c.domain,
          path: c.path,
          secure: c.secure,
          httpOnly: c.httpOnly,
          expirationDate: c.expirationDate,
          storeId: c.storeId,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
      sendResponse({ ok: true, cookies });
    })();
    return true;
  }

  if (msg.type === 'SM_COOKIES_SET') {
    const domain = typeof msg.domain === 'string' ? msg.domain : '.sahibinden.com';
    const name = typeof msg.name === 'string' ? msg.name.trim() : '';
    const value = typeof msg.value === 'string' ? msg.value : '';
    const path = typeof msg.path === 'string' && msg.path.startsWith('/') ? msg.path : '/';
    const secure = Boolean(msg.secure);
    const httpOnly = Boolean(msg.httpOnly);
    if (!name || !isSahibindenCookieDomain(domain)) {
      sendResponse({ ok: false });
      return false;
    }
    void (async () => {
      try {
        await browser.cookies?.set({
          url: buildCookieUrl({ domain, path, secure }),
          name,
          value,
          domain,
          path,
          secure,
          httpOnly,
          ...(typeof msg.expirationDate === 'number' ? { expirationDate: msg.expirationDate } : {}),
          ...(typeof msg.storeId === 'string' ? { storeId: msg.storeId } : {}),
        });
        sendResponse({ ok: true });
      } catch {
        sendResponse({ ok: false });
      }
    })();
    return true;
  }

  if (msg.type === 'SM_COOKIES_REMOVE') {
    const domain = typeof msg.domain === 'string' ? msg.domain : 'www.sahibinden.com';
    const name = typeof msg.name === 'string' ? msg.name : '';
    const path = typeof msg.path === 'string' ? msg.path : '/';
    const secure = Boolean(msg.secure);
    if (!name || !isSahibindenCookieDomain(domain)) {
      sendResponse({ ok: false });
      return false;
    }
    void (async () => {
      await browser.cookies?.remove({
        url: buildCookieUrl({ domain, path, secure }),
        name,
        ...(typeof msg.storeId === 'string' ? { storeId: msg.storeId } : {}),
      });
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (msg.type === 'SM_COOKIES_RESET_CDID') {
    void (async () => {
      await browser.cookies?.remove({ url: 'https://www.sahibinden.com/', name: 'cdid' });
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (msg.type === 'SM_COOKIES_CLEAR_ALL') {
    void (async () => {
      const list = (await browser.cookies?.getAll({ domain: 'sahibinden.com' })) ?? [];
      await Promise.all(
        list.map((c) =>
          browser.cookies?.remove({
            url: buildCookieUrl({ domain: c.domain, path: c.path, secure: c.secure }),
            name: c.name,
            storeId: c.storeId,
          }),
        ),
      );
      sendResponse({ ok: true, removed: list.length });
    })();
    return true;
  }

  return undefined;
};
