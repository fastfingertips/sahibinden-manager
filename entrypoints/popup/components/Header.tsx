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

export const Header = ({
  activeTab,
  onTabChange,
  isExtensionEnabled,
  onToggleExtension,
  notesCount,
  eliminatedCount,
  historyCount,
}: HeaderProps) => (
  <header className="mb-2.5">
    <div className="bg-[#ffda00] px-3.5 py-2.5 rounded-t -m-3 mb-0 flex items-center justify-between gap-2 shadow-xs border-b border-black/10">
      <div className="flex flex-col">
        <h1 className="text-[#222] font-bold text-[15px] tracking-tight uppercase leading-none">
          Sahibinden Manager
        </h1>
        <span className="text-[10.5px] text-[#222]/70 font-bold uppercase tracking-wider mt-0.5">
          Kontrol Paneli · {isExtensionEnabled ? 'Aktif' : 'Pasif'}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <label
          className="flex items-center gap-1.5 px-2 py-1 rounded-xs bg-black/10 hover:bg-black/15 cursor-pointer transition-colors"
          title={
            isExtensionEnabled
              ? 'Eklentiyi geçici olarak devre dışı bırak'
              : 'Eklentiyi yeniden etkinleştir'
          }
        >
          <span className="text-[11px] font-bold text-[#222] leading-none">
            {isExtensionEnabled ? 'Açık' : 'Kapalı'}
          </span>
          <div className="sh-switch scale-75">
            <input type="checkbox" checked={isExtensionEnabled} onChange={onToggleExtension} />
            <div className="slider"></div>
          </div>
        </label>
        {typeof (browser as unknown as SidePanelBrowserApi).sidePanel?.open === 'function' && (
          <button
            type="button"
            onClick={() => void openSidePanel()}
            title="Tarayıcı yan panelinde aç"
            className="px-2 py-1 rounded-xs bg-black/10 hover:bg-black/20 text-[#222] text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Yan Panel</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => browser.runtime.openOptionsPage()}
          title="Tarayıcı sekmesinde tam sayfa olarak aç"
          className="px-2 py-1 rounded-xs bg-black/10 hover:bg-black/20 text-[#222] text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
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
          <span>Tam Sayfa</span>
        </button>
      </div>
    </div>

    <nav className="flex border-b border-[#dbdbdb] dark:border-[#334155] -mx-3 bg-white dark:bg-[#1e293b] shadow-xs">
      <button
        type="button"
        onClick={() => onTabChange('settings')}
        className={`flex-1 py-2.5 text-[12px] font-semibold tracking-normal transition-all relative cursor-pointer ${
          activeTab === 'settings'
            ? 'text-[#417abb] dark:text-[#60a5fa]'
            : 'text-[#777] hover:text-[#444] dark:text-[#94a3b8] dark:hover:text-[#e2e8f0]'
        }`}
      >
        Ayarlar
        {activeTab === 'settings' && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#417abb] dark:bg-[#60a5fa]" />
        )}
      </button>

      <button
        type="button"
        onClick={() => onTabChange('notes')}
        className={`flex-1 py-2.5 text-[12px] font-semibold tracking-normal transition-all relative flex items-center justify-center gap-1.5 cursor-pointer ${
          activeTab === 'notes'
            ? 'text-[#417abb] dark:text-[#60a5fa]'
            : 'text-[#777] hover:text-[#444] dark:text-[#94a3b8] dark:hover:text-[#e2e8f0]'
        }`}
      >
        <span>Notlar</span>
        {typeof notesCount === 'number' && notesCount > 0 && (
          <span className="text-[10.5px] px-1.5 py-0.2 bg-[#fff8e1] text-[#855700] border border-[#ffe082] dark:bg-[#422006]/60 dark:text-[#fcd34d] dark:border-[#854d0e] rounded-xs font-bold">
            {notesCount}
          </span>
        )}
        {activeTab === 'notes' && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#417abb] dark:bg-[#60a5fa]" />
        )}
      </button>

      <button
        type="button"
        onClick={() => onTabChange('eliminated')}
        className={`flex-1 py-2.5 text-[12px] font-semibold tracking-normal transition-all relative flex items-center justify-center gap-1.5 cursor-pointer ${
          activeTab === 'eliminated'
            ? 'text-[#b91c1c] dark:text-[#f87171]'
            : 'text-[#777] hover:text-[#444] dark:text-[#94a3b8] dark:hover:text-[#e2e8f0]'
        }`}
      >
        <span>Elenenler</span>
        {typeof eliminatedCount === 'number' && eliminatedCount > 0 && (
          <span className="text-[10.5px] px-1.5 py-0.2 bg-[#fef2f2] text-[#991b1b] border border-[#fca5a5] dark:bg-[#450a0a]/60 dark:text-[#fca5a5] dark:border-[#991b1b] rounded-xs font-bold">
            {eliminatedCount}
          </span>
        )}
        {activeTab === 'eliminated' && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#b91c1c] dark:bg-[#f87171]" />
        )}
      </button>

      <button
        type="button"
        onClick={() => onTabChange('history')}
        className={`flex-1 py-2.5 text-[12px] font-semibold tracking-normal transition-all relative flex items-center justify-center gap-1.5 cursor-pointer ${
          activeTab === 'history'
            ? 'text-[#417abb] dark:text-[#60a5fa]'
            : 'text-[#777] hover:text-[#444] dark:text-[#94a3b8] dark:hover:text-[#e2e8f0]'
        }`}
      >
        <span>Geçmiş</span>
        {typeof historyCount === 'number' && historyCount > 0 && (
          <span className="text-[10.5px] px-1.5 py-0.2 bg-[#f0f4f8] text-[#417abb] border border-[#cddde9] dark:bg-[#1e3a5f]/50 dark:text-[#93c5fd] dark:border-[#2563eb]/40 rounded-xs font-bold">
            {historyCount}
          </span>
        )}
        {activeTab === 'history' && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#417abb] dark:bg-[#60a5fa]" />
        )}
      </button>

      <button
        type="button"
        onClick={() => onTabChange('about')}
        className={`flex-1 py-2.5 text-[12px] font-semibold tracking-normal transition-all relative cursor-pointer ${
          activeTab === 'about'
            ? 'text-[#417abb] dark:text-[#60a5fa]'
            : 'text-[#777] hover:text-[#444] dark:text-[#94a3b8] dark:hover:text-[#e2e8f0]'
        }`}
      >
        Hakkında
        {activeTab === 'about' && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#417abb] dark:bg-[#60a5fa]" />
        )}
      </button>
    </nav>
  </header>
);
