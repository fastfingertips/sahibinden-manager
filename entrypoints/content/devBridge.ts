type DevStorageKey = `local:${string}`;

interface DevRequestDetail {
  id?: string;
  action: 'get' | 'set' | 'remove' | 'ping';
  key?: DevStorageKey;
  value?: unknown;
}

const isLocalKey = (key: unknown): key is DevStorageKey =>
  typeof key === 'string' && key.startsWith('local:');

const executeDevAction = async (detail: DevRequestDetail): Promise<unknown> => {
  if (detail.action === 'ping') {
    return { ready: true, dev: true };
  }
  if (!isLocalKey(detail.key)) {
    throw new Error('Storage key must start with "local:"');
  }
  if (detail.action === 'get') {
    return storage.getItem(detail.key);
  }
  if (detail.action === 'set') {
    await storage.setItem(detail.key, detail.value);
    return true;
  }
  if (detail.action === 'remove') {
    await storage.removeItem(detail.key);
    return true;
  }
  throw new Error(`Unsupported dev action: ${String(detail.action)}`);
};

export const initDevBridge = (): void => {
  if (!import.meta.env.DEV) return;

  const api = {
    get: (key: DevStorageKey) => storage.getItem(key),
    set: (key: DevStorageKey, value: unknown) => storage.setItem(key, value),
    remove: (key: DevStorageKey) => storage.removeItem(key),
    ping: () => ({ ready: true, dev: true }),
  };

  (window as unknown as { __SM_DEV__?: typeof api }).__SM_DEV__ = api;

  document.addEventListener('sm-dev:request', (event) => {
    const customEvent = event as CustomEvent<DevRequestDetail>;
    const detail = customEvent.detail;
    if (!detail || typeof detail !== 'object') return;

    void executeDevAction(detail)
      .then((data) => {
        document.dispatchEvent(
          new CustomEvent('sm-dev:response', {
            detail: { id: detail.id, ok: true, data },
          }),
        );
      })
      .catch((err: unknown) => {
        document.dispatchEvent(
          new CustomEvent('sm-dev:response', {
            detail: {
              id: detail.id,
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            },
          }),
        );
      });
  });
};
