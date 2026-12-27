import { useCallback, useEffect, useState } from 'react';
import type { SiteCookieItem, SiteStorageEntry } from '@/utils/siteData';
import { ConfirmButton } from './ConfirmButton';
import { SiteDataRow } from './SiteDataRow';

interface SiteDataSectionProps {
  compact?: boolean;
}

export const SiteDataSection = ({ compact = false }: SiteDataSectionProps) => {
  const [expanded, setExpanded] = useState(!compact);
  const [activeArea, setActiveArea] = useState<'cookies' | 'storage'>('cookies');
  const [cookies, setCookies] = useState<SiteCookieItem[]>([]);
  const [storageItems, setStorageItems] = useState<SiteStorageEntry[]>([]);
  const [search, setSearch] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [newName, setNewName] = useState('');
  const [newValue, setNewValue] = useState('');

  const loadCookies = useCallback(async () => {
    try {
      const res = (await browser.runtime.sendMessage({ type: 'SM_COOKIES_LIST' })) as
        { ok?: boolean; cookies?: SiteCookieItem[] } | undefined;
      if (res?.ok && Array.isArray(res.cookies)) {
        setCookies(res.cookies);
      }
    } catch {
      // Ignore in non-extension preview
    }
  }, []);

  const loadSiteStorage = useCallback(async () => {
    try {
      const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id || !tab.url?.includes('sahibinden.com')) {
        setStorageItems([]);
        return;
      }
      const res = (await browser.tabs.sendMessage(tab.id, { type: 'SM_SITE_STORAGE_LIST' })) as
        { ok?: boolean; items?: SiteStorageEntry[] } | undefined;
      if (res?.ok && Array.isArray(res.items)) {
        setStorageItems(res.items);
      }
    } catch {
      setStorageItems([]);
    }
  }, []);

  useEffect(() => {
    if (!expanded) return;
    let active = true;
    void browser.runtime
      .sendMessage({ type: 'SM_COOKIES_LIST' })
      .then((res) => {
        const payload = res as { ok?: boolean; cookies?: SiteCookieItem[] } | undefined;
        if (active && payload?.ok && Array.isArray(payload.cookies)) {
          setCookies(payload.cookies);
        }
      })
      .catch(() => undefined);

    void browser.tabs
      .query({ active: true, currentWindow: true })
      .then(async ([tab]) => {
        if (!tab?.id || !tab.url?.includes('sahibinden.com')) {
          if (active) setStorageItems([]);
          return;
        }
        const res = (await browser.tabs.sendMessage(tab.id, { type: 'SM_SITE_STORAGE_LIST' })) as
          { ok?: boolean; items?: SiteStorageEntry[] } | undefined;
        if (active && res?.ok && Array.isArray(res.items)) {
          setStorageItems(res.items);
        }
      })
      .catch(() => {
        if (active) setStorageItems([]);
      });

    return () => {
      active = false;
    };
  }, [expanded]);

  const handleResetCdid = async () => {
    await browser.runtime.sendMessage({ type: 'SM_COOKIES_RESET_CDID' });
    setStatusMsg('cdid çerezi temizlendi.');
    void loadCookies();
  };

  const handleClearAllCookies = async () => {
    const res = (await browser.runtime.sendMessage({ type: 'SM_COOKIES_CLEAR_ALL' })) as
      { removed?: number } | undefined;
    setStatusMsg(`${res?.removed ?? 0} adet sahibinden.com çerezi temizlendi.`);
    void loadCookies();
  };

  const handleSaveCookie = async (cookie: SiteCookieItem) => {
    await browser.runtime.sendMessage({
      type: 'SM_COOKIES_SET',
      ...cookie,
      value: editValue,
    });
    setEditingKey(null);
    setStatusMsg(`"${cookie.name}" çerezi güncellendi.`);
    void loadCookies();
  };

  const handleRemoveCookie = async (cookie: SiteCookieItem) => {
    await browser.runtime.sendMessage({
      type: 'SM_COOKIES_REMOVE',
      ...cookie,
    });
    setStatusMsg(`"${cookie.name}" çerezi silindi.`);
    void loadCookies();
  };

  const handleAddCookie = async () => {
    if (!newName.trim()) return;
    await browser.runtime.sendMessage({
      type: 'SM_COOKIES_SET',
      name: newName.trim(),
      value: newValue,
      domain: '.sahibinden.com',
      path: '/',
      secure: true,
    });
    setNewName('');
    setNewValue('');
    setStatusMsg('Yeni çerez eklendi.');
    void loadCookies();
  };

  const handleSaveStorage = async (item: SiteStorageEntry) => {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;
    await browser.tabs.sendMessage(tab.id, {
      type: 'SM_SITE_STORAGE_SET',
      area: item.area,
      key: item.key,
      value: editValue,
    });
    setEditingKey(null);
    setStatusMsg(`"${item.key}" güncellendi.`);
    void loadSiteStorage();
  };

  const handleRemoveStorage = async (item: SiteStorageEntry) => {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;
    await browser.tabs.sendMessage(tab.id, {
      type: 'SM_SITE_STORAGE_REMOVE',
      area: item.area,
      key: item.key,
    });
    setStatusMsg(`"${item.key}" silindi.`);
    void loadSiteStorage();
  };

  const q = search.trim().toLowerCase();
  const filteredCookies = cookies.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.value.toLowerCase().includes(q),
  );
  const filteredStorage = storageItems.filter(
    (s) => !q || s.key.toLowerCase().includes(q) || s.value.toLowerCase().includes(q),
  );

  return (
    <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
            Çerezler & Site Verisi (sahibinden.com)
          </h2>
          <p className="text-[11px] text-[#666] dark:text-[#94a3b8] mt-0.5 leading-snug">
            Oturum/erişim çerezlerini (`cdid` vb.) ve sayfa deposunu görüntüleyip düzenleyin.
          </p>
        </div>
        {compact && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="px-2 py-1 rounded-xs bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#334155] dark:bg-[#0f172a] dark:hover:bg-[#334155] dark:text-[#e2e8f0] text-[11px] font-semibold cursor-pointer shrink-0"
          >
            {expanded ? 'Gizle' : 'Yönet'}
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => void handleResetCdid()}
          className="px-2.5 py-1 rounded-xs bg-[#eff6ff] hover:bg-[#dbeafe] text-[#1d4ed8] border border-[#bfdbfe] dark:bg-[#1e3a8a]/40 dark:text-[#93c5fd] dark:border-[#3b82f6]/40 text-[11px] font-semibold cursor-pointer"
          title="Olağan dışı erişim hatasını gidermek için cdid çerezini siler"
        >
          cdid Sıfırla (Erişim Kurtar)
        </button>
        <ConfirmButton
          label="Tüm Çerezleri Sıfırla"
          confirmLabel="Tüm çerezler silinsin mi?"
          onConfirm={() => void handleClearAllCookies()}
          className="px-2.5 py-1 rounded-xs bg-[#fef2f2] hover:bg-[#fee2e2] text-[#991b1b] border border-[#fecaca] dark:bg-[#450a0a]/40 dark:text-[#fca5a5] dark:border-[#991b1b] text-[11px] font-semibold cursor-pointer"
        />
      </div>

      {statusMsg && (
        <div className="px-2 py-1 rounded-xs text-[11px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] dark:bg-[#052e16]/50 dark:border-[#166534] dark:text-[#86efac]">
          {statusMsg}
        </div>
      )}

      {expanded && (
        <div className="space-y-2 pt-1 border-t border-[#eee] dark:border-[#334155]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveArea('cookies')}
                className={`px-2 py-1 rounded-xs text-[11px] font-semibold cursor-pointer ${
                  activeArea === 'cookies'
                    ? 'bg-[#417abb] text-white'
                    : 'bg-[#f1f5f9] text-[#475569] dark:bg-[#0f172a] dark:text-[#cbd5e1]'
                }`}
              >
                Çerezler ({cookies.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveArea('storage')}
                className={`px-2 py-1 rounded-xs text-[11px] font-semibold cursor-pointer ${
                  activeArea === 'storage'
                    ? 'bg-[#417abb] text-white'
                    : 'bg-[#f1f5f9] text-[#475569] dark:bg-[#0f172a] dark:text-[#cbd5e1]'
                }`}
              >
                Sayfa Deposu ({storageItems.length})
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                void loadCookies();
                void loadSiteStorage();
              }}
              className="text-[11px] text-[#417abb] dark:text-[#60a5fa] hover:underline cursor-pointer"
            >
              Yenile
            </button>
          </div>

          <input
            id="sm-site-data-search"
            name="sm-site-data-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Anahtar veya değer ara..."
            className="w-full px-2.5 py-1 text-[11.5px] bg-[#fdfdfd] border border-[#d1d5db] dark:bg-[#0f172a] dark:border-[#475569] dark:text-[#f1f5f9] rounded-xs outline-none focus:border-[#417abb]"
          />

          {activeArea === 'cookies' && (
            <>
              <div className="flex items-center gap-1.5">
                <input
                  id="sm-new-cookie-name"
                  name="sm-new-cookie-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Yeni çerez adı"
                  className="w-1/3 px-2 py-1 text-[11px] bg-[#fdfdfd] border border-[#d1d5db] dark:bg-[#0f172a] dark:border-[#475569] rounded-xs"
                />
                <input
                  id="sm-new-cookie-value"
                  name="sm-new-cookie-value"
                  type="text"
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  placeholder="Değer"
                  className="flex-1 px-2 py-1 text-[11px] bg-[#fdfdfd] border border-[#d1d5db] dark:bg-[#0f172a] dark:border-[#475569] rounded-xs"
                />
                <button
                  type="button"
                  onClick={() => void handleAddCookie()}
                  className="px-2 py-1 rounded-xs bg-[#417abb] text-white text-[11px] font-semibold cursor-pointer"
                >
                  Ekle
                </button>
              </div>

              <div className="max-h-[220px] overflow-y-auto divide-y divide-[#f1f5f9] dark:divide-[#334155] border border-[#eee] dark:border-[#334155] rounded-xs">
                {filteredCookies.length === 0 ? (
                  <div className="p-3 text-center text-[11px] text-[#888]">Çerez bulunamadı.</div>
                ) : (
                  filteredCookies.map((c) => {
                    const rowKey = `${c.domain}:${c.name}:${c.path}`;
                    const isEditing = editingKey === rowKey;
                    return (
                      <SiteDataRow
                        key={rowKey}
                        title={c.name}
                        meta={c.domain}
                        value={c.value}
                        isEditing={isEditing}
                        editValue={editValue}
                        onEditValueChange={setEditValue}
                        onToggleEdit={() => {
                          setEditingKey(isEditing ? null : rowKey);
                          setEditValue(c.value);
                        }}
                        onSave={() => void handleSaveCookie(c)}
                        onRemove={() => void handleRemoveCookie(c)}
                      />
                    );
                  })
                )}
              </div>
            </>
          )}

          {activeArea === 'storage' && (
            <div className="max-h-[220px] overflow-y-auto divide-y divide-[#f1f5f9] dark:divide-[#334155] border border-[#eee] dark:border-[#334155] rounded-xs">
              {filteredStorage.length === 0 ? (
                <div className="p-3 text-center text-[11px] text-[#888]">
                  Aktif sahibinden.com sekmesinde kayıtlı anahtar bulunamadı.
                </div>
              ) : (
                filteredStorage.map((s) => {
                  const rowKey = `${s.area}:${s.key}`;
                  const isEditing = editingKey === rowKey;
                  return (
                    <SiteDataRow
                      key={rowKey}
                      title={`[${s.area === 'localStorage' ? 'LS' : 'SS'}] ${s.key}`}
                      value={s.value}
                      isEditing={isEditing}
                      editValue={editValue}
                      onEditValueChange={setEditValue}
                      onToggleEdit={() => {
                        setEditingKey(isEditing ? null : rowKey);
                        setEditValue(s.value);
                      }}
                      onSave={() => void handleSaveStorage(s)}
                      onRemove={() => void handleRemoveStorage(s)}
                    />
                  );
                })
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
