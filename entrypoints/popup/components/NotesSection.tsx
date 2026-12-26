import { useState } from 'react';
import type { ListingNoteItem } from '../hooks/useStats';
import { formatDate, formatTimeAgo } from '@/utils/date';
import { ConfirmButton } from './ConfirmButton';

interface NotesSectionProps {
  notes: ListingNoteItem[];
  onRemoveNote: (adId: string) => void;
  onClearAllNotes: () => void;
  fullHeight?: boolean;
}

export const NotesSection = ({
  notes,
  onRemoveNote,
  onClearAllNotes,
  fullHeight = false,
}: NotesSectionProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenLink = (url: string) => {
    browser.tabs.create({ url });
  };

  const filtered = notes.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      item.title.toLowerCase().includes(q) ||
      item.text.toLowerCase().includes(q) ||
      item.adId.includes(q)
    );
  });

  return (
    <section className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs min-h-full flex flex-col">
      <div className="flex items-center justify-between border-b border-[#eee] dark:border-[#334155] pb-2 mb-2.5">
        <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
          İlan Notları ({notes.length})
        </h2>
        {notes.length > 0 && <ConfirmButton label="Tümünü Temizle" onConfirm={onClearAllNotes} />}
      </div>

      {notes.length > 3 && (
        <div className="mb-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Notlarda ara (başlık, not veya ilan no)..."
            className="w-full px-2.5 py-1.5 text-[12px] bg-[#fdfdfd] border border-[#d1d5db] dark:bg-[#0f172a] dark:border-[#475569] dark:text-[#f1f5f9] rounded-xs outline-none focus:border-[#417abb]"
          />
        </div>
      )}

      {notes.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-6 text-center text-[12px] text-[#777] dark:text-[#94a3b8] leading-relaxed">
          <div>
            Henüz ilana özel bir not almadınız.
            <br />
            İlan detay sayfalarındaki &quot;Not Al&quot; butonuyla eklediğiniz notlar burada
            listelenir.
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-4 text-center text-[12px] text-[#777] dark:text-[#94a3b8]">
          Aramanızla eşleşen not bulunamadı.
        </div>
      ) : (
        <div
          className={`${fullHeight ? 'max-h-[68vh] overflow-y-auto pr-1 ' : ''}space-y-2.5 divide-y divide-[#f4f4f4] dark:divide-[#334155]`}
        >
          {filtered.map((item) => (
            <div key={item.adId} className="pt-2.5 first:pt-0 group">
              <div className="flex items-start justify-between gap-2 mb-1">
                <button
                  type="button"
                  onClick={() => handleOpenLink(item.url)}
                  className="text-left text-[13px] font-semibold text-[#222] dark:text-[#f1f5f9] hover:text-[#417abb] dark:hover:text-[#60a5fa] transition-colors line-clamp-1 cursor-pointer flex-1"
                  title={item.title}
                >
                  {item.title}
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveNote(item.adId)}
                  className="text-[11px] text-[#999] hover:text-[#c00] dark:text-[#94a3b8] dark:hover:text-[#f87171] transition-colors cursor-pointer opacity-80 group-hover:opacity-100 flex-shrink-0"
                  title="Notu Sil"
                >
                  Sil
                </button>
              </div>

              <div className="bg-[#fffdf7] border border-[#f5eccb] dark:bg-[#422006]/30 dark:border-[#854d0e]/50 rounded-xs p-2 text-[12px] text-[#333] dark:text-[#fef3c7] leading-snug whitespace-pre-wrap break-words">
                {item.text}
              </div>

              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#777] dark:text-[#94a3b8]">
                <span className="font-mono text-[#555] dark:text-[#cbd5e1]">#{item.adId}</span>
                <div
                  className="flex items-center gap-1.5"
                  title={
                    item.createdAt && item.updatedAt && item.createdAt !== item.updatedAt
                      ? `Eklenme: ${formatDate(item.createdAt)} (${formatTimeAgo(item.createdAt)})\nSon Düzenlenme: ${formatDate(item.updatedAt)} (${formatTimeAgo(item.updatedAt)})`
                      : `Eklenme: ${formatDate(item.createdAt || item.updatedAt)} (${formatTimeAgo(item.createdAt || item.updatedAt)})`
                  }
                >
                  {item.createdAt && item.updatedAt && item.createdAt !== item.updatedAt ? (
                    <>
                      <span>Eklenme: {formatTimeAgo(item.createdAt)}</span>
                      <span>·</span>
                      <span>Düzenlenme: {formatTimeAgo(item.updatedAt)}</span>
                    </>
                  ) : (
                    <span>Eklenme: {formatTimeAgo(item.createdAt || item.updatedAt)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
