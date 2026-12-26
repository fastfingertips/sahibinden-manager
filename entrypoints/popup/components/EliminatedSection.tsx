import { useState } from 'react';
import type { EliminatedListingItem } from '../hooks/useStats';
import { formatDate, formatTimeAgo } from '@/utils/date';
import { ConfirmButton } from './ConfirmButton';

interface EliminatedSectionProps {
  eliminated: EliminatedListingItem[];
  onRemoveEliminated: (adId: string) => void;
  onClearAllEliminated: () => void;
  fullHeight?: boolean;
}

export const EliminatedSection = ({
  eliminated,
  onRemoveEliminated,
  onClearAllEliminated,
  fullHeight = false,
}: EliminatedSectionProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenLink = (url: string) => {
    browser.tabs.create({ url });
  };

  const filtered = eliminated.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      item.title.toLowerCase().includes(q) ||
      item.reason.toLowerCase().includes(q) ||
      item.adId.includes(q)
    );
  });

  return (
    <section className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs min-h-full flex flex-col">
      <div className="flex items-center justify-between border-b border-[#eee] dark:border-[#334155] pb-2 mb-2.5">
        <h2 className="text-[11px] font-bold text-[#b91c1c] dark:text-[#f87171] uppercase tracking-wider flex items-center gap-1.5">
          <svg
            viewBox="0 0 24 24"
            width="13"
            height="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
          </svg>
          Elenen İlanlar ({eliminated.length})
        </h2>
        {eliminated.length > 0 && (
          <ConfirmButton
            label="Tümünü Temizle"
            onConfirm={onClearAllEliminated}
            className="text-[11px] text-[#777] hover:text-[#b91c1c] dark:text-[#94a3b8] dark:hover:text-[#f87171] transition-colors cursor-pointer"
          />
        )}
      </div>

      {eliminated.length > 3 && (
        <div className="mb-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Elenen ilanlarda ara (başlık, neden veya no)..."
            className="w-full px-2.5 py-1.5 text-[12px] bg-[#fdfdfd] border border-[#d1d5db] dark:bg-[#0f172a] dark:border-[#475569] dark:text-[#f1f5f9] rounded-xs outline-none focus:border-[#ef4444]"
          />
        </div>
      )}

      {eliminated.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-6 text-center text-[12px] text-[#777] dark:text-[#94a3b8] leading-relaxed">
          <div>
            Henüz elenen bir ilan bulunmuyor.
            <br />
            İlan detay sayfalarındaki &quot;İlanı Ele&quot; seçeneğiyle elediğiniz ilanlar burada
            listelenir.
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-4 text-center text-[12px] text-[#777] dark:text-[#94a3b8]">
          Aramanızla eşleşen elenmiş ilan bulunamadı.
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
                  className="text-left text-[13px] font-semibold text-[#222] dark:text-[#f1f5f9] hover:text-[#b91c1c] dark:hover:text-[#f87171] transition-colors line-clamp-1 cursor-pointer flex-1 line-through"
                  title={item.title}
                >
                  {item.title}
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveEliminated(item.adId)}
                  className="text-[11px] text-[#999] hover:text-[#b91c1c] dark:text-[#94a3b8] dark:hover:text-[#f87171] transition-colors cursor-pointer opacity-80 group-hover:opacity-100 flex-shrink-0"
                  title="Elemeyi Kaldır"
                >
                  Elemeyi Kaldır
                </button>
              </div>

              <div className="bg-[#fef2f2] border border-[#fecaca] dark:bg-[#450a0a]/40 dark:border-[#991b1b]/60 rounded-xs p-2 text-[12px] text-[#991b1b] dark:text-[#fecaca] leading-snug whitespace-pre-wrap break-words">
                <span className="font-semibold text-[#7f1d1d] dark:text-[#fca5a5]">Neden: </span>
                {item.reason && item.reason.trim() ? (
                  item.reason
                ) : (
                  <span className="italic opacity-70">Belirtilmedi</span>
                )}
              </div>

              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#777] dark:text-[#94a3b8]">
                <span className="font-mono text-[#555] dark:text-[#cbd5e1]">#{item.adId}</span>
                <div
                  className="flex items-center gap-1.5"
                  title={`Elenme: ${formatDate(item.createdAt || item.updatedAt)} (${formatTimeAgo(item.createdAt || item.updatedAt)})`}
                >
                  <span>Elenme: {formatTimeAgo(item.createdAt || item.updatedAt)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
