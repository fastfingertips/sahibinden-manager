export type TabType = 'settings' | 'notes' | 'eliminated' | 'history' | 'about';

interface SidePanelBrowserApi {
  sidePanel?: {
    open: (options: { windowId: number }) => Promise<void>;
  };
}

const openSidePanel = async () => {
  const sidePanelApi = (browser as unknown as SidePanelBrowserApi).sidePanel;
  if (!sidePanelApi?.open) return;
  const currentWindow = await browser.windows.getCurrent();
  if (typeof currentWindow.id === 'number') {
    await sidePanelApi.open({ windowId: currentWindow.id });
    window.close();
  }
};

interface HeaderProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  isExtensionEnabled: boolean;
  onToggleExtension: () => void;
  notesCount?: number;
  eliminatedCount?: number;
  historyCount?: number;
}

const formatTabCount = (count?: number): string | null => {
  if (typeof count !== 'number' || count <= 0) return null;
  return count > 999 ? '999+' : String(count);
};

export const Header = ({
  activeTab,
  onTabChange,
  isExtensionEnabled,
  onToggleExtension,
  notesCount,
  eliminatedCount,
  historyCount,
}: HeaderProps) => {
  const tabs: Array<{
    id: TabType;
    label: string;
    count?: number;
    activeClass: string;
    indicatorClass: string;
    badgeClass: string;
  }> = [
    {
      id: 'settings',
      label: 'Ayarlar',
      activeClass: 'text-[#417abb] dark:text-[#60a5fa]',
      indicatorClass: 'bg-[#417abb] dark:bg-[#60a5fa]',
      badgeClass: '',
    },
    {
      id: 'notes',
      label: 'Notlar',
      count: notesCount,
      activeClass: 'text-[#417abb] dark:text-[#60a5fa]',
      indicatorClass: 'bg-[#417abb] dark:bg-[#60a5fa]',
      badgeClass:
        'bg-[#fff8e1] text-[#855700] border-[#ffe082] dark:bg-[#422006]/60 dark:text-[#fcd34d] dark:border-[#854d0e]',
    },
    {
      id: 'eliminated',
      label: 'Elenenler',
      count: eliminatedCount,
      activeClass: 'text-[#b91c1c] dark:text-[#f87171]',
      indicatorClass: 'bg-[#b91c1c] dark:bg-[#f87171]',
      badgeClass:
        'bg-[#fef2f2] text-[#991b1b] border-[#fca5a5] dark:bg-[#450a0a]/60 dark:text-[#fca5a5] dark:border-[#991b1b]',
    },
    {
      id: 'history',
      label: 'Geçmiş',
      count: historyCount,
      activeClass: 'text-[#417abb] dark:text-[#60a5fa]',
      indicatorClass: 'bg-[#417abb] dark:bg-[#60a5fa]',
      badgeClass:
        'bg-[#f0f4f8] text-[#417abb] border-[#cddde9] dark:bg-[#1e3a5f]/50 dark:text-[#93c5fd] dark:border-[#2563eb]/40',
    },
    {
      id: 'about',
      label: 'Hakkında',
      activeClass: 'text-[#417abb] dark:text-[#60a5fa]',
      indicatorClass: 'bg-[#417abb] dark:bg-[#60a5fa]',
      badgeClass: '',
    },
  ];

  return (
    <header className="flex-shrink-0">
      <div className="bg-[#ffda00] px-3 py-2.5 flex items-center justify-between gap-2 border-b border-black/10">
        <div className="flex flex-col min-w-0">
          <h1 className="text-[#222] font-bold text-[15px] tracking-tight uppercase leading-none truncate">
            Sahibinden Manager
          </h1>
          <span className="text-[10.5px] text-[#222]/70 font-bold uppercase tracking-wider mt-0.5 leading-none">
            Kontrol Paneli · {isExtensionEnabled ? 'Aktif' : 'Pasif'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <label
            className="h-7 inline-flex items-center gap-1.5 px-2 rounded-xs bg-black/10 hover:bg-black/15 cursor-pointer transition-colors whitespace-nowrap"
            title={
              isExtensionEnabled
                ? 'Eklentiyi geçici olarak devre dışı bırak'
                : 'Eklentiyi yeniden etkinleştir'
            }
          >
            <span className="text-[11px] font-bold text-[#222] leading-none">
              {isExtensionEnabled ? 'Açık' : 'Kapalı'}
            </span>
            <div className="sh-switch scale-75 origin-right">
              <input type="checkbox" checked={isExtensionEnabled} onChange={onToggleExtension} />
              <div className="slider"></div>
            </div>
          </label>
          {typeof (browser as unknown as SidePanelBrowserApi).sidePanel?.open === 'function' && (
            <button
              type="button"
              onClick={() => void openSidePanel()}
              title="Tarayıcı yan panelinde aç"
              aria-label="Tarayıcı yan panelinde aç"
              className="w-7 h-7 rounded-xs bg-black/10 hover:bg-black/20 text-[#222] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="15" y1="3" x2="15" y2="21" />
              </svg>
            </button>
          )}
          <button
            type="button"
            onClick={() => browser.runtime.openOptionsPage()}
            title="Tarayıcı sekmesinde tam sayfa olarak aç"
            aria-label="Tarayıcı sekmesinde tam sayfa olarak aç"
            className="w-7 h-7 rounded-xs bg-black/10 hover:bg-black/20 text-[#222] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </button>
        </div>
      </div>

      <nav className="grid grid-cols-5 w-full border-b border-[#dbdbdb] dark:border-[#334155] bg-white dark:bg-[#1e293b] shadow-xs">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const formattedCount = formatTabCount(tab.count);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              title={
                typeof tab.count === 'number' && tab.count > 0
                  ? `${tab.label} (${tab.count})`
                  : tab.label
              }
              className={`h-9 px-0.5 flex items-center justify-center gap-1 text-[11.5px] font-semibold tracking-normal whitespace-nowrap transition-colors relative cursor-pointer min-w-0 ${
                isActive
                  ? tab.activeClass
                  : 'text-[#777] hover:text-[#444] dark:text-[#94a3b8] dark:hover:text-[#e2e8f0]'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              {formattedCount !== null && (
                <span
                  className={`inline-flex items-center justify-center h-4 min-w-[16px] px-1 text-[10px] leading-none rounded-xs border font-bold tabular-nums flex-shrink-0 ${tab.badgeClass}`}
                >
                  {formattedCount}
                </span>
              )}
              {isActive && (
                <div className={`absolute bottom-0 left-0 right-0 h-[2px] ${tab.indicatorClass}`} />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
