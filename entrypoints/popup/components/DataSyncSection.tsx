import { useEffect, useRef, useState } from 'react';
import { ConfirmButton } from './ConfirmButton';
import {
  exportAllStorageBackup,
  importBackupsIntoStorage,
  parseBackupJson,
  type SahibindenManagerBackup,
} from '@/utils/backup';

const LOCAL_QUOTA_BYTES = 10 * 1024 * 1024;

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

interface DataSyncSectionProps {
  compact?: boolean;
}

export const DataSyncSection = ({ compact = false }: DataSyncSectionProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [includeSettings, setIncludeSettings] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const [usedBytes, setUsedBytes] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  const readBytesInUse = async (): Promise<number | null> => {
    try {
      const localArea = browser.storage.local as unknown as {
        getBytesInUse?: (keys: null) => Promise<number>;
      };
      if (typeof localArea.getBytesInUse === 'function') {
        return await localArea.getBytesInUse(null);
      }
    } catch {
      // Tarayıcı getBytesInUse desteklemiyorsa sessizce atla
    }
    return null;
  };

  useEffect(() => {
    let active = true;
    const localArea = browser.storage.local as unknown as {
      getBytesInUse?: (keys: null) => Promise<number>;
    };
    if (typeof localArea.getBytesInUse === 'function') {
      localArea
        .getBytesInUse(null)
        .then((bytes) => {
          if (active) setUsedBytes(bytes);
        })
        .catch(() => undefined);
    }
    return () => {
      active = false;
    };
  }, []);

  const handleExport = async () => {
    setIsBusy(true);
    setFeedback(null);
    try {
      const backup = await exportAllStorageBackup();
      const json = JSON.stringify(backup, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dateStr = new Date().toISOString().slice(0, 10);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `sahibinden-manager-yedek-${dateStr}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);

      const viewedCount = Object.keys(backup.data.viewedListings).length;
      const notesCount = Object.keys(backup.data.listingNotes).length;
      const elimCount = Object.keys(backup.data.eliminatedListings).length;
      const filteredCount =
        (backup.data.filteredAdsCount ?? 0) + (backup.data.filteredRefurbishedCount ?? 0);
      setFeedback({
        type: 'success',
        text: `Yedek indirildi (${viewedCount} ziyaret, ${notesCount} not, ${elimCount} elenen, ${filteredCount} reklam/yepy).`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Yedek dışa aktarılamadı.',
      });
    } finally {
      setIsBusy(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setIsBusy(true);
    setFeedback(null);
    try {
      const backups: SahibindenManagerBackup[] = [];
      for (const file of files) {
        const text = await file.text();
        backups.push(parseBackupJson(text));
      }

      const summary = await importBackupsIntoStorage(backups, {
        mode: importMode,
        includeSettings,
      });

      const totalFiltered = summary.filteredAdsCount + summary.filteredRefurbishedCount;
      const bytes = await readBytesInUse();
      if (bytes !== null) setUsedBytes(bytes);
      const modeDetail =
        importMode === 'merge'
          ? 'Mevcut verileriniz korundu; çakışan kayıtlarda en güncel not/eleme, en eski ilk ziyaret ve en yüksek sayaç esas alındı.'
          : 'Mevcut veriler silindi ve yalnızca seçilen yedek dosyalarındaki kayıtlar yüklendi.';
      setFeedback({
        type: 'success',
        text: `${files.length} dosya ${importMode === 'merge' ? 'birleştirildi' : 'yüklendi'}: ${summary.viewedTotal} ziyaret (+${summary.viewedAdded} yeni), ${summary.notesTotal} not (+${summary.notesAdded} yeni), ${summary.eliminatedTotal} elenen (+${summary.eliminatedAdded} yeni), ${summary.keywordsTotal} kelime, ${summary.categoriesTotal} kategori, ${totalFiltered} reklam/yepy. ${modeDetail}`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Yedek dosyası okunamadı.',
      });
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <section className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs space-y-3">
      <div>
        <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
          Veri Yedekleme & Tarayıcılar Arası Birleştirme
        </h2>
        <p className="mt-1 text-[11.5px] text-[#666] dark:text-[#94a3b8] leading-snug">
          Farklı tarayıcı veya bilgisayarlardaki ziyaret, not, eleme ve hariç tutma verilerinizi
          JSON olarak dışa aktarıp tek bir yerde birleştirebilirsiniz (aynı anda birden fazla dosya
          seçebilirsiniz).
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={isBusy}
          onClick={handleExport}
          className="px-3 py-1.5 rounded-xs bg-[#417abb] hover:bg-[#366196] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-white text-[12px] font-semibold transition-colors cursor-pointer disabled:opacity-50"
        >
          Yedeği Dışa Aktar (.json)
        </button>

        {importMode === 'replace' ? (
          <ConfirmButton
            label="Yedek Yükle / Üzerine Yaz (.json)"
            confirmLabel="Mevcut veriler silinecek!"
            onConfirm={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded-xs bg-[#fef2f2] hover:bg-[#fee2e2] text-[#991b1b] border border-[#fecaca] dark:bg-[#450a0a]/40 dark:hover:bg-[#450a0a]/70 dark:text-[#fca5a5] dark:border-[#991b1b] text-[12px] font-semibold transition-colors cursor-pointer"
          />
        ) : (
          <button
            type="button"
            disabled={isBusy}
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded-xs bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#1e293b] border border-[#cbd5e1] dark:bg-[#0f172a] dark:hover:bg-[#334155] dark:text-[#f1f5f9] dark:border-[#475569] text-[12px] font-semibold transition-colors cursor-pointer disabled:opacity-50"
          >
            Yedek Yükle / Birleştir (.json)
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div
        className={`pt-2.5 border-t border-[#f0f0f0] dark:border-[#334155] flex ${
          compact ? 'flex-col gap-2' : 'flex-wrap items-center justify-between gap-3'
        } text-[11.5px]`}
      >
        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-1.5 cursor-pointer text-[#333] dark:text-[#cbd5e1]">
            <input
              type="radio"
              name={`sm-import-mode-${compact ? 'c' : 'f'}`}
              checked={importMode === 'merge'}
              onChange={() => setImportMode('merge')}
            />
            <span>Birleştir (Önerilen)</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer text-[#333] dark:text-[#cbd5e1]">
            <input
              type="radio"
              name={`sm-import-mode-${compact ? 'c' : 'f'}`}
              checked={importMode === 'replace'}
              onChange={() => setImportMode('replace')}
            />
            <span>Üzerine Yaz</span>
          </label>
        </div>

        <label className="inline-flex items-center gap-1.5 cursor-pointer text-[#555] dark:text-[#94a3b8]">
          <input
            type="checkbox"
            checked={includeSettings}
            onChange={(e) => setIncludeSettings(e.target.checked)}
          />
          <span>Eklenti ayarlarını da içe aktar</span>
        </label>
      </div>

      <p className="text-[11px] text-[#666] dark:text-[#94a3b8] leading-snug bg-[#f8fafc] dark:bg-[#0f172a]/50 border border-[#e2e8f0] dark:border-[#334155] rounded-xs px-2.5 py-1.5">
        {importMode === 'merge'
          ? 'Birleştirme modu mevcut verilerinizi silmez; iki taraftaki ziyaret, not, eleme, kelime ve kategori kayıtlarını birleştirir.'
          : 'Dikkat: Üzerine Yaz modu mevcut tüm verilerinizi siler ve yalnızca seçilen dosyalardaki kayıtları yükler.'}
      </p>

      {usedBytes !== null && (
        <div className="pt-2 border-t border-[#f0f0f0] dark:border-[#334155] space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-[#666] dark:text-[#94a3b8]">
            <span>Kullanılan Yerel Depolama</span>
            <span className="font-mono text-[#334155] dark:text-[#cbd5e1]">
              {formatBytes(usedBytes)} / 10 MB (%
              {((usedBytes / LOCAL_QUOTA_BYTES) * 100).toFixed(1)})
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#e2e8f0] dark:bg-[#0f172a] overflow-hidden">
            <div
              className="h-full bg-[#417abb] dark:bg-[#3b82f6] transition-all"
              style={{
                width: `${Math.min(100, Math.max(1, (usedBytes / LOCAL_QUOTA_BYTES) * 100))}%`,
              }}
            />
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`px-2.5 py-2 rounded-xs text-[11.5px] leading-snug border ${
            feedback.type === 'success'
              ? 'bg-[#f0fdf4] border-[#bbf7d0] text-[#166534] dark:bg-[#052e16]/50 dark:border-[#166534] dark:text-[#86efac]'
              : 'bg-[#fef2f2] border-[#fecaca] text-[#991b1b] dark:bg-[#450a0a]/50 dark:border-[#991b1b] dark:text-[#fca5a5]'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </section>
  );
};
