interface SiteDataRowProps {
  title: string;
  meta?: string;
  value: string;
  isEditing: boolean;
  editValue: string;
  onEditValueChange: (val: string) => void;
  onToggleEdit: () => void;
  onSave: () => void;
  onRemove: () => void;
}

export const SiteDataRow = ({
  title,
  meta,
  value,
  isEditing,
  editValue,
  onEditValueChange,
  onToggleEdit,
  onSave,
  onRemove,
}: SiteDataRowProps) => (
  <div className="p-2 text-[11px] space-y-1">
    <div className="flex items-center justify-between gap-2">
      <span className="font-mono font-bold text-[#222] dark:text-[#f1f5f9] truncate">{title}</span>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {meta && <span className="text-[10px] text-[#777]">{meta}</span>}
        <button
          type="button"
          onClick={onToggleEdit}
          className="text-[#417abb] dark:text-[#60a5fa] cursor-pointer"
        >
          {isEditing ? 'İptal' : 'Düzenle'}
        </button>
        <button
          type="button"
          onClick={onRemove}
          className="text-[#dc2626] dark:text-[#f87171] cursor-pointer"
        >
          Sil
        </button>
      </div>
    </div>
    {isEditing ? (
      <div className="flex items-center gap-1.5">
        <input
          type="text"
          value={editValue}
          onChange={(e) => onEditValueChange(e.target.value)}
          className="flex-1 px-2 py-0.5 text-[11px] font-mono border border-[#417abb] rounded-xs dark:bg-[#0f172a]"
        />
        <button
          type="button"
          onClick={onSave}
          className="px-2 py-0.5 bg-[#417abb] text-white rounded-xs font-semibold cursor-pointer"
        >
          Kaydet
        </button>
      </div>
    ) : (
      <div className="font-mono text-[10.5px] text-[#555] dark:text-[#94a3b8] truncate">
        {value || '(boş)'}
      </div>
    )}
  </div>
);
