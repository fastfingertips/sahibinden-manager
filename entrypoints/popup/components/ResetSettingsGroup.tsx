import { useState } from 'react';
import { resetSettingsToDefaults } from '@/utils/defaultSettings';
import { ConfirmButton } from './ConfirmButton';

export const ResetSettingsGroup = () => {
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleResetDefaults = async () => {
    await resetSettingsToDefaults();
    setResetMessage(
      'Tüm ayarlar varsayılana döndürüldü (ziyaret, not ve eleme verileriniz korundu).',
    );
  };

  return (
    <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
            Varsayılan Ayarlar
          </h2>
          <p className="text-[11px] text-[#666] dark:text-[#94a3b8] leading-snug mt-0.5">
            Tüm görünüm ve filtre ayarlarını sade varsayılanlara döndürür; kayıtlı verilerinizi
            silmez.
          </p>
        </div>
        <ConfirmButton
          label="Varsayılana Dön"
          confirmLabel="Ayarlar sıfırlansın mı?"
          onConfirm={() => void handleResetDefaults()}
          className="px-2.5 py-1.5 rounded-xs bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#334155] border border-[#cbd5e1] dark:bg-[#0f172a] dark:hover:bg-[#334155] dark:text-[#e2e8f0] dark:border-[#475569] text-[11.5px] font-semibold transition-colors cursor-pointer shrink-0"
        />
      </div>
      {resetMessage && (
        <div className="px-2.5 py-1.5 rounded-xs text-[11px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] dark:bg-[#052e16]/50 dark:border-[#166534] dark:text-[#86efac]">
          {resetMessage}
        </div>
      )}
    </div>
  );
};
