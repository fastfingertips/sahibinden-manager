import { useState } from 'react';
import type { HistoryItem } from '../hooks/useStats';
import { formatDate, formatTimeAgo } from '@/utils/date';
import { ConfirmButton } from './ConfirmButton';

interface HistorySectionProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onRemoveItem: (id: string) => void;
  fullHeight?: boolean;
}

export const HistorySection = ({
  history,
  onClearHistory,
  onRemoveItem,
  fullHeight = false,
}: HistorySectionProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenLink = (url: string) => {
    browser.tabs.create({ url });
  };

  const filtered = history.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return item.title.toLowerCase().includes(q) || item.id.includes(q);
  });

  return (
    <section className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs min-h-full flex flex-col">
      <div className="flex items-center justify-between border-b border-[#eee] dark:border-[#334155] pb-2 mb-2.5">
        <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
          Ziyaret Geçmişi ({history.length})
        </h2>
        {history.length > 0 && <ConfirmButton label="Tümünü Temizle" onConfirm={onClearHistory} />}
      </div>

      {history.length > 3 && (
        <div className="mb-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Geçmişte ara (başlık veya ilan no)..."
            className="w-full px-2.5 py-1.5 text-[12px] bg-[#fdfdfd] border border-[#d1d5db] dark:bg-[#0f172a] dark:border-[#475569] dark:text-[#f1f5f9] rounded-xs outline-none focus:border-[#417abb]"
          />
        </div>
      )}

      {history.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-6 text-center text-[12px] text-[#777] dark:text-[#94a3b8] leading-relaxed">
          <div>
            Henüz incelenmiş bir ilan kaydı bulunmuyor.
            <br />
            Ziyaret ettiğiniz ilanlar otomatik olarak burada listelenecektir.
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-4 text-center text-[12px] text-[#777] dark:text-[#94a3b8]">
          Aramanızla eşleşen ziyaret kaydı bulunamadı.
        </div>
      ) : (
        <div
          className={`${fullHeight ? 'max-h-[68vh] overflow-y-auto pr-1 ' : ''}space-y-2.5 divide-y divide-[#f4f4f4] dark:divide-[#334155]`}
        >
          {filtered.map((item) => {
            const firstAgo = formatTimeAgo(item.firstVisitedAt);
            const lastAgo = formatTimeAgo(item.lastVisitedAt);
            const showBothTimes =
              Boolean(item.firstVisitedAt && item.lastVisitedAt) &&
              item.firstVisitedAt !== item.lastVisitedAt &&
              firstAgo !== lastAgo;

            return (
              <div key={item.id} className="pt-2.5 first:pt-0 group flex flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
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
                    onClick={() => onRemoveItem(item.id)}
                    className="text-[11px] text-[#999] hover:text-[#c00] dark:text-[#94a3b8] dark:hover:text-[#f87171] transition-colors cursor-pointer opacity-80 group-hover:opacity-100 flex-shrink-0"
                    title="Kaydı Kaldır"
                  >
                    Kaldır
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#777] dark:text-[#94a3b8]">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[#555] dark:text-[#cbd5e1]">#{item.id}</span>
                    {item.visitCount > 1 && (
                      <span className="px-1.5 py-0.2 bg-[#f0f4f8] text-[#417abb] dark:bg-[#1e3a5f]/60 dark:text-[#93c5fd] rounded-xs font-semibold">
                        {item.visitCount} kez
                      </span>
                    )}
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-[11px]"
                    title={
                      item.firstVisitedAt &&
                      item.lastVisitedAt &&
                      item.firstVisitedAt !== item.lastVisitedAt
                        ? `İlk: ${formatDate(item.firstVisitedAt)} (${firstAgo})\nSon: ${formatDate(item.lastVisitedAt)} (${lastAgo})`
                        : `İlk ziyaret: ${formatDate(item.firstVisitedAt || item.lastVisitedAt)} (${formatTimeAgo(item.firstVisitedAt || item.lastVisitedAt)})`
                    }
                  >
                    {showBothTimes ? (
                      <>
                        <span>İlk: {firstAgo}</span>
                        <span>·</span>
                        <span>Son: {lastAgo}</span>
                      </>
                    ) : (
                      <span>
                        Son ziyaret: {formatTimeAgo(item.lastVisitedAt || item.firstVisitedAt)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
