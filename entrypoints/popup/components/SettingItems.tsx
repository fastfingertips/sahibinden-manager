import type { ReactNode } from 'react';
import { SettingsSearchContext, useSettingsSearchMatch } from '../hooks/useSettingsSearch';
import { ConfirmButton } from './ConfirmButton';

export const CountClearRow = ({
  label,
  count,
  clearLabel = 'Temizle',
  onConfirm,
}: {
  label: string;
  count: number;
  clearLabel?: string;
  onConfirm?: () => void;
}) => (
  <div className="mt-1.5 flex items-center justify-between text-[11px] bg-[#f8fafc] dark:bg-[#0f172a]/50 px-2.5 py-1.5 rounded-xs border border-[#eee] dark:border-[#334155]">
    <span className="text-[#555] dark:text-[#cbd5e1]">
      {label}: <strong className="text-[#222] dark:text-[#f1f5f9]">{count}</strong>
    </span>
    {count > 0 && onConfirm && <ConfirmButton label={clearLabel} onConfirm={onConfirm} />}
  </div>
);

export const SettingsSearchProvider = ({
  query,
  children,
}: {
  query: string;
  children: ReactNode;
}) => <SettingsSearchContext.Provider value={query}>{children}</SettingsSearchContext.Provider>;

export const RecommendedTag = ({ text }: { text: string }) => (
  <span className="inline-flex items-center text-[10px] font-medium px-1.5 py-[2px] leading-none rounded-xs bg-[#f1f5f9] text-[#64748b] dark:bg-[#334155]/60 dark:text-[#94a3b8] whitespace-nowrap shrink-0">
    {text}
  </span>
);

interface SettingItemProps {
  label: string;
  description: string;
  checked: boolean;
  onChange?: () => void;
  disabled?: boolean;
  borderTop?: boolean;
  recommended?: 'on' | 'off';
  children?: ReactNode;
}

export const SettingItem = ({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  borderTop = false,
  recommended,
  children,
}: SettingItemProps) => {
  const matches = useSettingsSearchMatch(label, description);
  if (!matches) return null;

  return (
    <div
      className={`flex flex-col space-y-1 ${borderTop ? 'pt-2.5 border-t border-[#f0f0f0] dark:border-[#334155]' : ''} ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
    >
      <label className="flex items-center justify-between gap-2 group cursor-pointer">
        <span className="flex items-center flex-wrap gap-1.5 min-w-0">
          <span className="text-[13px] font-medium text-[#222] dark:text-[#f1f5f9] group-hover:text-[#417abb] dark:group-hover:text-[#60a5fa] transition-colors">
            {label}
          </span>
          {recommended && (
            <RecommendedTag text={recommended === 'on' ? 'Önerilen: Açık' : 'Önerilen: Kapalı'} />
          )}
        </span>
        <div className="sh-switch shrink-0">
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
};

interface SettingSubItemProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  recommended?: 'on' | 'off';
}

export const SettingSubItem = ({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  recommended,
}: SettingSubItemProps) => (
  <div className="sm-sub-reveal mt-1.5 ml-2 px-2.5 py-1.5 border border-[#e2e8f0] dark:border-[#334155] flex flex-col space-y-0.5 bg-[#f8fafc] dark:bg-[#0f172a]/50 rounded-xs">
    <label className="flex items-center justify-between gap-2 group cursor-pointer">
      <span className="flex items-center flex-wrap gap-1.5 min-w-0">
        <span className="text-[12px] font-medium text-[#333] dark:text-[#e2e8f0] group-hover:text-[#417abb] dark:group-hover:text-[#60a5fa] transition-colors">
          {label}
        </span>
        {recommended && (
          <RecommendedTag text={recommended === 'on' ? 'Önerilen: Açık' : 'Önerilen: Kapalı'} />
        )}
      </span>
      <div className="sh-switch scale-90 shrink-0">
        <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} />
        <div className="slider"></div>
      </div>
    </label>
    <p className="text-[11px] text-[#666] dark:text-[#94a3b8] leading-snug">{description}</p>
  </div>
);
