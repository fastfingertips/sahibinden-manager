import { useState } from 'react';

interface ConfirmButtonProps {
  label: string;
  confirmLabel?: string;
  onConfirm: () => void;
  className?: string;
  title?: string;
}

export const ConfirmButton = ({
  label,
  confirmLabel = 'Emin misiniz?',
  onConfirm,
  className = 'text-[11px] text-[#777] hover:text-[#c00] dark:text-[#94a3b8] dark:hover:text-[#f87171] transition-colors cursor-pointer',
  title,
}: ConfirmButtonProps) => {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button type="button" onClick={() => setConfirming(true)} className={className} title={title}>
        {label}
      </button>
    );
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-1.5 text-[11px]">
      <span className="text-[#b91c1c] dark:text-[#fca5a5] font-medium">{confirmLabel}</span>
      <button
        type="button"
        onClick={() => {
          setConfirming(false);
          onConfirm();
        }}
        className="px-1.5 py-0.5 rounded-xs bg-[#dc2626] hover:bg-[#b91c1c] text-white font-semibold cursor-pointer transition-colors"
      >
        Evet
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="px-1.5 py-0.5 rounded-xs bg-[#e5e7eb] hover:bg-[#d1d5db] text-[#374151] dark:bg-[#334155] dark:hover:bg-[#475569] dark:text-[#e2e8f0] font-medium cursor-pointer transition-colors"
      >
        Vazgeç
      </button>
    </span>
  );
};
