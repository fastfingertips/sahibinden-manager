export const AboutSection = () => (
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
            Eklenti, Sahibinden.com üzerindeki ilan verilerinin ve görsellerinin erişilebilirliğini
            artırmak amacıyla geliştirilmiştir.
          </p>
        </div>
      </div>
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
