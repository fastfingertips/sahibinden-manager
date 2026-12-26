import { formatTimeAgo } from '@/utils/date';
import { useReleaseStatus } from '../hooks/useReleaseStatus';

export const AboutSection = () => {
  const { currentVersion, releaseInfo, isChecking, checkForUpdates } = useReleaseStatus();

  return (
    <section className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs text-[12px] min-h-full flex flex-col">
      <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-4 mb-3">
        {/* Sol Sütun: Geliştirici ve Bağlantılar */}
        <div className="space-y-2.5">
          <div>
            <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-1">
              Geliştirici
            </h2>
            <a
              href="https://github.com/fastfingertips"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-[#222] dark:text-[#f1f5f9] font-semibold hover:text-[#417abb] dark:hover:text-[#60a5fa] transition-colors"
            >
              fastfingertips
            </a>
          </div>

          <div>
            <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-1">
              Kaynak Kod
            </h2>
            <a
              href="https://github.com/fastfingertips/sahibinden-manager"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-[12px] text-[#417abb] dark:text-[#60a5fa] hover:underline font-semibold"
            >
              github.com/sahibinden-manager
            </a>
          </div>
        </div>

        {/* Sağ Sütun: Proje Amacı */}
        <div className="space-y-2.5">
          <div>
            <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-1">
              Proje Amacı
            </h2>
            <p className="text-[12px] text-[#555] dark:text-[#cbd5e1] leading-snug">
              Eklenti, Sahibinden.com üzerindeki ilan verilerinin ve görsellerinin
              erişilebilirliğini artırmak amacıyla geliştirilmiştir.
            </p>
          </div>
        </div>
      </div>

      {/* Sürüm ve Güncelleme Durumu */}
      <div className="p-2.5 mb-3 rounded-xs bg-[#f9fafb] border border-[#e5e7eb] dark:bg-[#0f172a]/50 dark:border-[#334155]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider">
              Sürüm & Güncelleme
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11.5px]">
              <span className="font-semibold text-[#222] dark:text-[#f1f5f9] tabular-nums">
                Kurulu: v{currentVersion}
              </span>
              {releaseInfo?.latestVersion && (
                <span className="text-[#777] dark:text-[#94a3b8] tabular-nums">
                  · Depo: v{releaseInfo.latestVersion}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            disabled={isChecking}
            onClick={() => void checkForUpdates(true)}
            className="px-2.5 py-1 rounded-xs bg-white hover:bg-[#f3f4f6] border border-[#d1d5db] text-[#333] dark:bg-[#1e293b] dark:hover:bg-[#334155] dark:border-[#475569] dark:text-[#e2e8f0] text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            {isChecking ? 'Kontrol ediliyor...' : 'Kontrol Et'}
          </button>
        </div>

        {releaseInfo && (
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
            {releaseInfo.hasUpdate && releaseInfo.latestVersion ? (
              <a
                href={releaseInfo.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1d4ed8] dark:text-[#60a5fa] font-semibold hover:underline"
              >
                Yeni sürüm mevcut (v{releaseInfo.latestVersion}) — Sürümü Aç
              </a>
            ) : releaseInfo.error ? (
              <span className="text-[#b91c1c] dark:text-[#fca5a5]">{releaseInfo.error}</span>
            ) : (
              <span className="text-[#15803d] dark:text-[#4ade80] font-medium">
                Eklentiniz güncel.
              </span>
            )}
            <span className="text-[#888] dark:text-[#94a3b8] flex-shrink-0">
              {formatTimeAgo(releaseInfo.checkedAt)}
            </span>
          </div>
        )}
      </div>

      {/* Yasal Uyarı */}
      <div className="mt-auto pt-2.5 border-t border-[#eee] dark:border-[#334155]">
        <p className="text-[11px] text-[#777] dark:text-[#94a3b8] leading-snug">
          <strong>Yasal Uyarı:</strong> Bu proje bağımsız ve açık kaynaklı bir yazılımdır.
          Sahibinden.com ile resmi veya kurumsal bir bağlantısı bulunmamaktadır.
        </p>
      </div>
    </section>
  );
};
