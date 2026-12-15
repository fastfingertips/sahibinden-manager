# Sahibinden Manager

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/clmhdfffongojikfoeficbgkddkhobkc?style=flat-square&label=Chrome%20Web%20Store&color=16a34a)](https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc)
[![GitHub Release](https://img.shields.io/github/v/release/fastfingertips/sahibinden-manager?style=flat-square&color=2563eb)](https://github.com/fastfingertips/sahibinden-manager/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/fastfingertips/sahibinden-manager/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/fastfingertips/sahibinden-manager/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-ffda00.svg?style=flat-square)](https://github.com/fastfingertips/sahibinden-manager/blob/main/LICENSE)
[![Privacy: Local](https://img.shields.io/badge/Storage-Local-16a34a?style=flat-square)](https://github.com/fastfingertips/sahibinden-manager/blob/main/PRIVACY.md)

**Sahibinden Manager**, sahibinden.com arama sonuçları ve ilan detay sayfaları için Chrome ve Firefox tarayıcı eklentisidir. Tüm veriler tarayıcının yerel depolamasında (`chrome.storage.local`) tutulur.

> **[Chrome Web Store'dan Yükle](https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc)**

---

## Özellikler

### Arama Listesi & Görünüm

- **Kompakt Liste Görünümü:** Standart, Mini Resim (üzerine gelince büyük önizleme), Resimsiz ve Metin Tablosu (hizalı veri tablosu) görünüm seçenekleri.
- **Sütun Gizleme ve Gösterme:** Arama tablosundaki sütunları sağ kenarlıklarından gizleme ve araç çubuğundaki sütun menüsünden geri açma.
- **Fiyat Sütunu Isı Haritası:** Arama listesindeki ilan fiyatlarını ucuzdan (yeşil) pahalıya (kırmızı) göre arka plan rengiyle işaretleme.
- **Param Güvende Etiketi Daraltma:** Arama sonuçlarındaki "Param Güvende" etiketini yalnızca ikon olarak gösterme ve üzerine gelince genişletme.
- **Klavye ile İlan Gezinimi:** Arama listesinde `Yukarı / Aşağı` ok tuşlarıyla ilanlar arasında gezinme ve `Enter` (mevcut veya yeni sekmede) ile açma.
- **Ziyaret Edilmemiş İlanları Toplu Açma:** Sayfadaki incelenmemiş ilanları (3, 5, 10, 20 veya tümü) butonla ya da `U` tuşuyla arka plan sekmelerinde açma.
- **Arama Sonuçlarını CSV Dışa Aktarma:** Mevcut sayfadaki görünür ilanları tablo sütunları, linkler, notlar ve eleme nedenleriyle Excel uyumlu `.csv` olarak indirme.
- **Tüm Sayfaları Tek Tabloda Yükleme:** Çok sayfalı aramalarda araç çubuğundaki `Tümünü Yükle` butonuyla sonraki sayfaları sırayla mevcut listeye ekleme (Sahibinden sayfa sınırı dahilinde).

### İlan Takibi, Notlar & Eleme

- **Ziyaret Geçmişi ve Takip Sütunu:** İncelenen ilanları ziyaret sayısı, ilk kontrol zamanı ve son kontrol zamanı rozetleriyle takip etme (ilk ve son ziyaret aynı zamandaysa tek rozet gösterilir).
- **İlan Not Defteri:** İlan detay sayfalarında kişisel not ekleme/düzenleme, arama listesinde not rozeti görme ve panelden tüm notları yönetme.
- **İlan Eleme:** Arama listesi satırında veya ilan detayında ilan eleme, eleme nedeni ekleme, listede üzeri çizili/soluk gösterme ve arama ile elenen ilanları yönetme.
- **Fiyat Geçmişi Analizi:** Favori ilan fiyat tarihçesi sayfasında oransal değişim yüzdeleri ve özet istatistik gösterimi.

### Filtreleme & Hariç Tutma

- **İlan Filtreleme Menüsü:** Elenen ilanları, ziyaret edilen ilanları, yenilenmiş cihaz (Yepy) bloklarını ve reklam/doping satırlarını gizleme veya geri açma.
- **Kelime Hariç Tutma:** Sol kenar çubuğundan istenmeyen kelimeleri ekleyerek başlığında bu kelimeler geçen ilanları listeden gizleme.
- **Kategori Hariç Tutma:** Sol kenar çubuğundan istenmeyen alt kategorileri hariç tutarak sonuçlardan gizleme.
- **Filtre Sayaçları:** Gizlenen Yepy ve reklam/doping öğelerinin sayısını görüntüleme ve sıfırlama.

### İlan Detayı, Medya & Kopyalama

- **Izgara Görünümü (Tüm Resimler):** İlan sayfasındaki küçük resimleri sayfalama olmadan ızgara düzeninde listeleme.
- **Fotoğraf İndirici:** İlan ana görseli, küçük resimler ve Mega Slideshow (lightbox) üzerindeki görselleri indirme.
- **İlan Açıklaması Kopyalama:** İlan detayındaki açıklama metnini tek butonla panoya kopyalama.
- **İlan Bilgilerini Markdown Kopyalama:** İlan başlığı, fiyatı, konumu ve teknik özelliklerini Markdown formatında panoya kopyalama.
- **Soru-Cevap Araçları:** İlan detayındaki gizli soru-cevap yanıtlarını otomatik genişletme, soru-cevapları kopyalama ve soru/yorum yapılan ilanları rozetle işaretleme.

### Yönetim, Yedekleme & Gizlilik

- **Ana Eklenti Anahtarı:** Üst çubuktaki anahtarla eklentiyi geçici olarak devre dışı bırakma ve yeniden etkinleştirme.
- **Popup ve Tam Sayfa Web Paneli:** Popup penceresi, tarayıcı sekmesinde açılan tam sayfa yönetim paneli (`Tam Sayfa`) ve sistem temasına (`Açık`/`Koyu`) otomatik uyum.
- **Yedekleme ve Tarayıcılar Arası Birleştirme:** Ziyaret geçmişi, notlar, elenen ilanlar, yorumlar, hariç tutulan kelime/kategoriler, gizli sütunlar, sayaçlar ve ayarları `.json` olarak dışa aktarma; birden fazla yedek dosyasını birleştirme veya üzerine yazma.
- **Kritik İşlemlerde Onay:** Geçmiş temizleme, sayaç sıfırlama ve üzerine yazma işlemlerinde onay adımı.

---

## Kurulum

### 1. Chrome Web Store

- **[Sahibinden Manager — Chrome Web Store](https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc)** sayfasından **Chrome'a Ekle** butonuna tıklayarak kurabilirsiniz.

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

Katkıda bulunmak için [CONTRIBUTING.md](CONTRIBUTING.md) rehberini ve projenin tasarım kurallarını içeren [PRINCIPLES.md](PRINCIPLES.md) dosyasını inceleyebilirsiniz.

---

## Proje Prensipleri

Eklenti aşağıdaki temel kurallara göre geliştirilir:

- **Sahibinden Arayüzüne Uyum:** Eklenen kontroller sitenin mevcut düzeni ve tipografisiyle uyumlu tutulur.
- **Tam Türkçe Destek:** Arayüz, rozetler, tarih biçimleri ve CSV dışa aktarımları eksiksiz Türkçe çalışır.
- **Yerel Depolama:** Veriler yalnızca tarayıcının yerel depolamasında (`chrome.storage.local`) saklanır; dış sunucuya aktarılmaz.
- **Sade Varsayılanlar:** Ekstra sütunlar yalnızca veri olduğunda açılır; kritik silme/sıfırlama işlemleri onay ister.

Tüm maddeler için [PRINCIPLES.md](PRINCIPLES.md) dosyasına bakın.

---

## Gizlilik ve Lisans

- **Gizlilik:** Tüm veriler yalnızca tarayıcının yerel `chrome.storage.local` alanında tutulur; uzak sunuculara veri aktarılmaz. Ayrıntılar için [PRIVACY.md](PRIVACY.md) dosyasına bakın.
- **Lisans:** [MIT](LICENSE)

**Yasal Uyarı:** Bu proje bağımsız bir açık kaynak aracıdır. sahibinden.com (Sahibinden Bilgi Teknolojileri Paz. ve Tic. A.Ş.) ile herhangi bir resmi bağı, ortaklığı veya sponsorluğu bulunmamaktadır.
