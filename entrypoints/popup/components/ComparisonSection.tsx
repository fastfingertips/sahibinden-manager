import { useState } from 'react';
import { buildCompareSpecRows, type CompareListingItem } from '@/utils/compareListings';
import { ConfirmButton } from './ConfirmButton';

interface ComparisonSectionProps {
  items: CompareListingItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export const ComparisonSection = ({ items, onRemoveItem, onClearAll }: ComparisonSectionProps) => {
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const rows = buildCompareSpecRows(items, onlyDifferences);

  return (
    <section className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eee] dark:border-[#334155] pb-2 mb-3">
        <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
          Yan Yana İlan Karşılaştırma ({items.length}/5)
        </h2>
        <div className="flex items-center gap-3">
          {items.length > 1 && (
            <label className="inline-flex items-center gap-1.5 text-[11.5px] text-[#444] dark:text-[#cbd5e1] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyDifferences}
                onChange={(e) => setOnlyDifferences(e.target.checked)}
                className="cursor-pointer"
              />
              <span>Sadece Farkları Göster</span>
            </label>
          )}
          {items.length > 0 && <ConfirmButton label="Tümünü Temizle" onConfirm={onClearAll} />}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="py-10 text-center text-[12px] text-[#777] dark:text-[#94a3b8] leading-relaxed">
          Henüz karşılaştırma listesine ilan eklemediniz.
          <br />
          İlan detay sayfalarındaki &quot;Karşılaştır&quot; butonuyla en fazla 5 ilanı buraya
          sabitleyebilirsiniz.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-[#e5e7eb] dark:border-[#334155]">
                <th className="py-2 px-2 text-left text-[11px] font-bold text-[#666] dark:text-[#94a3b8] w-36">
                  Özellik
                </th>
                {items.map((item) => (
                  <th key={item.id} className="py-2 px-2 text-left align-top min-w-[160px]">
                    <div className="flex items-start justify-between gap-1.5">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12px] font-semibold text-[#417abb] dark:text-[#60a5fa] hover:underline line-clamp-2"
                        title={item.title}
                      >
                        {item.title}
                      </a>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        title="Karşılaştırmadan çıkar"
                        className="text-[11px] text-[#999] hover:text-[#dc2626] cursor-pointer flex-shrink-0"
                      >
                        ×
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] dark:divide-[#334155]">
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className={row.isDifferent ? 'bg-[#fffbeb]/70 dark:bg-[#422006]/25' : ''}
                >
                  <td className="py-1.5 px-2 font-semibold text-[#555] dark:text-[#cbd5e1]">
                    {row.label}
                  </td>
                  {row.values.map((val, idx) => (
                    <td
                      key={`${row.label}-${items[idx]?.id ?? idx}`}
                      className="py-1.5 px-2 text-[#222] dark:text-[#f1f5f9]"
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
