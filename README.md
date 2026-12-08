# Sahibinden Manager

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/clmhdfffongojikfoeficbgkddkhobkc?style=flat-square&label=Chrome%20Web%20Store&color=16a34a)](https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc)
[![GitHub Release](https://img.shields.io/github/v/release/fastfingertips/sahibinden-manager?style=flat-square&color=2563eb)](https://github.com/fastfingertips/sahibinden-manager/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/fastfingertips/sahibinden-manager/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/fastfingertips/sahibinden-manager/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-ffda00.svg?style=flat-square)](https://github.com/fastfingertips/sahibinden-manager/blob/main/LICENSE)
[![Privacy: 100% Local](https://img.shields.io/badge/Privacy-100%25%20Local-16a34a?style=flat-square)](https://github.com/fastfingertips/sahibinden-manager/blob/main/PRIVACY.md)

**Sahibinden Manager**, ilan arama ve inceleme süreçlerini hızlandırmak için geliştirilmiş, sıfır telemetri ve %100 yerel depolama odaklı açık kaynak bir tarayıcı eklentisidir (Chrome & Firefox).

> **[Chrome Web Store'dan Yükle](https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc)** — Tek tıkla kurun, güncellemeleri otomatik alın.

---

## Özellikler

- **Kompakt Liste Görünümü:** Standart, **Mini Resim** (hover ile büyütülmüş önizleme) ve **Resimsiz** modları ile tek ekranda çok daha fazla ilan inceleme.
- **Ziyaret Takibi & Akıllı Rozetler:** İncelenen ilanları yalnızca ihtiyaç olduğunda açılan ayrı **Takip** sütununda ilk/son kontrol zamanı, not, soru ve eleme rozetleriyle işaretleme (ilk ve son ziyaret aynı zamandaysa tek rozet gösterilir).
- **Sütun Gizleme / Gösterme:** Arama tablosundaki sütunları sağ kenarlıklarından tek tıkla gizleme ve araç çubuğundaki sütun menüsünden geri açma.
- **Param Güvende İkon Daraltma:** Arama sonuçlarında "Param Güvende" etiketini sağ kenarda yalnızca ikon olarak gösterip üzerine gelince sola doğru genişletme (ayarlanabilir).
- **Fiyat Sütunu Isı Haritası:** Sayfadaki görünür ilanların fiyatlarını ucuzdan (yeşil) pahalıya (kırmızı) doğru koşullu arka plan rengiyle vurgulama (isteğe bağlı).
- **Tek Tıkla İlan Eleme:** Arama listesi satırında veya detay sayfasında tek tıkla ilan eleme, isteğe bağlı eleme nedeni ekleme ve listeden gizleme.
- **İlan Filtreleme Penceresi:** Elenen, ziyaret edilen, yenilenmiş cihaz (Yepy) ve reklam/doping satırlarını anlık gizleme veya geri açma.
- **Kelime & Kategori Hariç Tutma:** Sol kenar çubuğundan istenmeyen kelimeleri ve alt kategorileri ekleyerek sonuçlardan anlık gizleme.
- **Ziyaret Edilmemiş İlanları Toplu Açma:** Sayfadaki incelenmemiş ilanları tek tıkla veya `U` kısayoluyla arka plan sekmelerinde açma.
- **Kişisel Not Defteri:** İlan detayında not alma, arama listesinde not rozeti görüntüleme ve kontrol panelinden tüm notları yönetme.
- **Fiyat Geçmişi & Soru-Cevap:** Favori fiyat tarihçesinde oransal değişim analizi, soru-cevap yanıtlarını otomatik genişletme ve yapılandırılmış ilan verisini Markdown olarak kopyalama.
- **Fotoğraf İndirici & Klavye Gezinimi:** İlan görsellerini yüksek çözünürlükte indirme, `Yukarı/Aşağı` ok tuşları ve `Enter` ile hızlı gezinme.
- **Tam Sayfa Web Paneli & Sistem Teması:** Popup'ın yanı sıra tarayıcı sekmesinde tam sayfa yönetim paneli (`Tam Sayfa`) ve sistem temasına (`Açık`/`Koyu`) otomatik uyum.
- **Çoklu Tarayıcı Yedekleme & Birleştirme:** Ziyaret, not, eleme, filtre ve ayarları JSON olarak dışa aktarma; farklı tarayıcılardan alınan birden fazla yedek dosyasını çakışmasız birleştirme.

---

## Kurulum

### 1. Chrome Web Store (Önerilen)

- **[Sahibinden Manager — Chrome Web Store](https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc)** sayfasından **Chrome'a Ekle** butonuna tıklayarak tek tıkla kurabilirsiniz.

### 2. Hazır Paket (GitHub Releases)

1. [Releases](https://github.com/fastfingertips/sahibinden-manager/releases) sayfasından tarayıcınıza uygun güncel `.zip` paketini indirin (`chrome` veya `firefox`).
2. Arşivi bir klasöre çıkartın.
3. Chrome / Brave / Edge adres çubuğuna `chrome://extensions` yazın, **Geliştirici Modu**'nu açın ve **Paketlenmemiş öğe yükle** ile çıkarttığınız klasörü seçin.

### 3. Kaynak Koddan Derleme

```bash
git clone https://github.com/fastfingertips/sahibinden-manager.git
cd sahibinden-manager
npm install
npm run build          # Chrome MV3 (.output/chrome-mv3)
npm run build:firefox  # Firefox (.output/firefox-mv2)
```

---

## Geliştirme

Katkıda bulunmak için [CONTRIBUTING.md](CONTRIBUTING.md) rehberini inceleyebilirsiniz.

---

## Gizlilik ve Lisans

- **Gizlilik:** Tüm veriler yalnızca tarayıcının yerel `chrome.storage.local` alanında tutulur; hiçbir uzak sunucuya veri aktarılmaz. Ayrıntılar için [PRIVACY.md](PRIVACY.md) dosyasına bakın.
- **Lisans:** [MIT](LICENSE)

**Yasal Uyarı:** Bu proje bağımsız bir açık kaynak geliştirici aracıdır. sahibinden.com (Sahibinden Bilgi Teknolojileri Paz. ve Tic. A.Ş.) ile herhangi bir resmi bağı, ortaklığı veya sponsorluğu bulunmamaktadır.
