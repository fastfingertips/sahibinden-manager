import type { ReactNode } from 'react';

interface SettingItemProps {
  label: string;
  description: string;
  checked: boolean;
  onChange?: () => void;
  disabled?: boolean;
  borderTop?: boolean;
  children?: ReactNode;
}

export const SettingItem = ({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  borderTop = false,
  children,
}: SettingItemProps) => (
  <div
    className={`flex flex-col space-y-1 ${borderTop ? 'pt-2.5 border-t border-[#f0f0f0] dark:border-[#334155]' : ''} ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
  >
    <label className="flex items-center justify-between gap-2 group cursor-pointer">
      <span className="text-[13px] font-medium text-[#222] dark:text-[#f1f5f9] group-hover:text-[#417abb] dark:group-hover:text-[#60a5fa] transition-colors">
        {label}
      </span>
      <div className="sh-switch">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onChange?.()}
          disabled={disabled}
        />
        <div className="slider"></div>
      </div>
    </label>
    <p className="text-[11.5px] text-[#666] dark:text-[#94a3b8] leading-snug">{description}</p>
    {children}
  </div>
);

interface SettingSubItemProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}

export const SettingSubItem = ({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: SettingSubItemProps) => (
  <div className="mt-1.5 ml-1 pl-3 border-l-2 border-[#d0dbe5] dark:border-[#3b82f6]/50 flex flex-col space-y-0.5 py-1.5 bg-[#f9fafb] dark:bg-[#0f172a]/50 rounded-r-xs pr-2.5">
    <label className="flex items-center justify-between gap-2 group cursor-pointer">
      <span className="text-[12px] font-medium text-[#333] dark:text-[#e2e8f0] group-hover:text-[#417abb] dark:group-hover:text-[#60a5fa] transition-colors">
        {label}
      </span>
      <div className="sh-switch scale-90 origin-right">
        <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} />
        <div className="slider"></div>
      </div>
    </label>
    <p className="text-[11px] text-[#666] dark:text-[#94a3b8] leading-snug">{description}</p>
  </div>
);
