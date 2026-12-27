interface SettingsSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SettingsSearchBar = ({ value, onChange }: SettingsSearchBarProps) => (
  <div className="relative">
    <input
      id="sm-settings-search"
      name="sm-settings-search"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Ayarlarda ara (örn: fiyat, döviz, sütun, önizle)..."
      aria-label="Ayarlarda ara"
      className="w-full pl-3 pr-8 py-1.5 text-[12px] bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] dark:text-[#f1f5f9] rounded-sm outline-none focus:border-[#417abb] shadow-xs"
    />
    {value && (
      <button
        type="button"
        onClick={() => onChange('')}
        title="Aramayı temizle"
        aria-label="Aramayı temizle"
        className="absolute right-2 top-1/2 -translate-y-1/2 text-[13px] text-[#888] hover:text-[#222] dark:hover:text-[#f1f5f9] cursor-pointer px-1"
      >
        ×
      </button>
    )}
  </div>
);
