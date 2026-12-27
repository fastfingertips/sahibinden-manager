<div align="center">

<img src="public/icon/128.png" alt="Sahibinden Manager" width="96" height="96" />

<h1>Sahibinden Manager</h1>

<p>
  <strong>Sahibinden Manager</strong>, sahibinden.com arama sonuçları ve ilan detay sayfaları için Chrome ve Firefox tarayıcı eklentisidir.<br />
  Tüm veriler tarayıcının yerel depolamasında (<code>chrome.storage.local</code>) tutulur.
</p>

<p>
  <a href="https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc"><img src="https://img.shields.io/chrome-web-store/v/clmhdfffongojikfoeficbgkddkhobkc?style=flat-square&label=Chrome%20Web%20Store&color=16a34a" alt="Chrome Web Store" /></a>
  <a href="https://github.com/fastfingertips/sahibinden-manager/releases"><img src="https://img.shields.io/github/v/release/fastfingertips/sahibinden-manager?style=flat-square&color=2563eb" alt="GitHub Release" /></a>
  <a href="https://github.com/fastfingertips/sahibinden-manager/actions"><img src="https://img.shields.io/github/actions/workflow/status/fastfingertips/sahibinden-manager/ci.yml?branch=main&style=flat-square&label=CI" alt="CI" /></a>
  <a href="https://github.com/fastfingertips/sahibinden-manager/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-ffda00.svg?style=flat-square" alt="License: MIT" /></a>
  <a href="https://github.com/fastfingertips/sahibinden-manager/blob/main/PRIVACY.md"><img src="https://img.shields.io/badge/Storage-Local-16a34a?style=flat-square" alt="Privacy: Local" /></a>
</p>

<p>
  <a href="https://chromewebstore.google.com/detail/sahibinden-manager/clmhdfffongojikfoeficbgkddkhobkc"><strong>Chrome Web Store'dan Yükle</strong></a>
</p>

</div>

---

## Özellikler

### Arama Listesi & Görünüm

- **Kompakt Liste Görünümü:** Standart, Mini Resim (üzerine gelince büyük önizleme), Resimsiz ve Metin Tablosu (hizalı veri tablosu) görünüm seçenekleri.
- **Sütun Gizleme ve Gösterme:** Arama tablosundaki sütunları sağ kenarlıklarından gizleme ve araç çubuğundaki sütun menüsünden geri açma.
- **Fiyat Sütunu Isı Haritası:** Arama listesindeki ilan fiyatlarını ucuzdan (yeşil) pahalıya (kırmızı) göre arka plan rengiyle işaretleme.
- **Param Güvende Etiketi Daraltma:** Arama sonuçlarındaki "Param Güvende" etiketini yalnızca ikon olarak gösterme ve üzerine gelince genişletme.
- **Klavye ile İlan Gezinimi:** Arama listesinde `Yukarı / Aşağı` ok tuşlarıyla ilanlar arasında gezinme ve `Enter` (mevcut veya yeni sekmede) ile açma.
- **Ziyaret Edilmemiş İlanları Toplu Açma:** Sayfadaki incelenmemiş ilanları (3, 5, 10, 20 veya tümü) butonla ya da `U` tuşuyla arka plan sekmelerinde açma, buton üzerinde `seçili / sayfadaki ziyaret edilmemiş` sayısını görme ve Chrome'da açılan sekmeleri tek bir `Sahibinden` sekme grubunda toplama.
- **Arama Sonuçlarını CSV Dışa Aktarma:** Mevcut sayfadaki görünür ilanları tablo sütunları, linkler, notlar ve eleme nedenleriyle Excel uyumlu `.csv` olarak indirme.
- **Tüm Sayfaları Tek Tabloda Yükleme:** Çok sayfalı aramalarda araç çubuğundaki `Tümünü Yükle` butonuyla sonraki sayfaları sırayla mevcut listeye ekleme (Sahibinden sayfa sınırı dahilinde).
- **Sayfa Yüklenmeden Stil Uygulama:** Gizleme ve kompakt görünüm sınıflarını `document_start` aşamasında uygulayarak sayfa açılışındaki görsel sıçramayı önleme.

### İlan Takibi, Notlar & Eleme

- **Ziyaret Geçmişi ve Takip Sütunu:** İncelenen ilanları ziyaret sayısı, ilk kontrol zamanı ve son kontrol zamanı rozetleriyle takip etme (ilk ve son ziyaret aynı zamandaysa tek rozet gösterilir).
- **İlan Not Defteri:** İlan detay sayfalarında kişisel not ekleme/düzenleme, arama listesinde not rozeti görme ve panelden tüm notları yönetme.
- **İlan Eleme:** Arama listesi satırında veya ilan detayında ilan eleme, eleme nedeni ekleme, listede üzeri çizili/soluk gösterme ve arama ile elenen ilanları yönetme.
- **Fiyat Geçmişi Analizi:** Favori ilan fiyat tarihçesi sayfasında oransal değişim yüzdeleri ve özet istatistik gösterimi.
- **Yerel Fiyat Değişimi Takibi:** Gezindiğiniz ilanların fiyatlarını yalnızca tarayıcıda (`chrome.storage.local`, en fazla `4.000` kayıt sınırı ile) saklayarak düşüş/artış yüzdelerini ve sık fiyat değişimlerini rozetle gösterme.
- **Piyasa Özeti Şeridi:** Arama sonuçlarının üstünde min, medyan, %10–90 kırpılmış ortalama, kelepir eşiği ve en ucuz ilana kaydırma butonu gösterimi.
- **Emlak `TL/m²` ve Kredi Hesaplayıcı:** Emlak listelerinde `TL/m²` birim fiyat rozeti, ilan detayında peşinat/vade/faiz üzerinden aylık taksit ve kira amortismanı hesabı.
- **Başlık ↔ Açıklama Tutarsızlık Uyarısı:** Başlıkta boyasız/hatasız/tramersiz yazarken açıklama veya ekspertiz şemasında boya, değişen ya da yapısal hasar geçen ilanlarda uyarı gösterimi.
- **Konut Aralık & Konum Filtreleri:** Bina yaşı, oda sayısı, kat sayısı ve bulunduğu kat için `Min–Max` aralık seçimi ile sol menüden `İl/İlçe` hariç tutma.
- **Opsiyonel Döviz Karşılığı:** İsteğe bağlı açılan önbellekli kur ile TL fiyatlarının yanında `USD` veya `EUR` karşılığı gösterimi.
- **Satıcı / Galeri Kara Listesi:** İlan detayından engellenen satıcı veya galerilerin tüm ilanlarını arama listesinde gizleme.
- **Yan Yana İlan Karşılaştırma:** İlan detayından sabitlenen en fazla `5` ilanı tam sayfa panelde "Sadece Farkları Göster" seçeneğiyle kıyaslama.
- **Hızlı İlan Önizleme:** Arama satırlarındaki `Önizle` butonuyla sekme açmadan ilan özeti ve teknik detayları görüntüleme.
- **Ayarlar Arama & Gri İkon Kısayolu:** Popup ayarları içinde anlık arama kutusu ve `sahibinden.com` dışındayken gri ikona tıklandığında doğrudan Sahibinden.com açma seçeneği.
- **Çerezler, Site Verisi & Erişim Kurtarma:** `sahibinden.com` çerezlerini (`cdid` dahil) ve sayfa `localStorage`/`sessionStorage` verilerini görüntüleyip düzenleme, tek tıkla "Olağan dışı erişim" (`cdid`) kurtarma ve isteğe bağlı varsayılan 50 ilan (`pagingSize=50`) desteği.
- **Koyu Tema (Zero-Flashbang):** `document_start` aşamasında beyaz parlama olmadan `sahibinden.com` sayfalarını koyu temaya geçirme seçeneği.
- **Mesajlar Güvenlik Kalkanı:** `/mesajlar` ekranında doğrulanmamış dış bağlantıları ve şüpheli kapora/ödeme ifadelerini algılayarak mesaj üzerinde uyarı gösterme.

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

- **Ana Eklenti Anahtarı & Durum İkonu:** Üst çubuktaki anahtarla eklentiyi geçici olarak devre dışı bırakma; devre dışı veya `sahibinden.com` dışındaki sekmelerde araç çubuğu ikonunun otomatik grileşmesi (`OFF` rozeti) ve kapsam dışı sekmelerde `Tamam` ile kapatılabilen ön uyarı katmanı.
- **Popup, Yan Panel ve Tam Sayfa Web Paneli:** Sabit boyutlu popup penceresi, Chrome Yan Paneli (`Alt+Shift+S`), tarayıcı sekmesinde açılan tam sayfa yönetim paneli (`Tam Sayfa`), sistem temasına (`Açık`/`Koyu`) otomatik uyum ve GitHub Releases üzerinden önbellekli sürüm kontrolü.
- **Adres Çubuğu ve Sağ Tık Kısayolları:** Tarayıcı adres çubuğuna `sm <sorgu>` yazarak kayıtlı notlar, elenenler ve ziyaret geçmişi içinde arama yapma; Sahibinden ilan bağlantılarına sağ tıklayarak paneli açma, ilanı eleme veya seçili ilan numarasını yeni sekmede açma.
- **Yedekleme ve Tarayıcılar Arası Birleştirme:** Ziyaret geçmişi, notlar, elenen ilanlar, yorumlar, hariç tutulan kelime/kategoriler, gizli sütunlar, sayaçlar ve ayarları `.json` olarak dışa aktarma; birden fazla yedek dosyasını birleştirme veya üzerine yazma ve yerel depolama (`chrome.storage.local`) kullanım miktarını izleme.
- **Kritik İşlemlerde Onay & Varsayılana Dön:** Geçmiş temizleme, sayaç sıfırlama ve üzerine yazma işlemlerinde onay adımı; tek tıkla ayarları varsayılana döndürme (`Varsayılana Dön`) ve `Notlar` / `Elenenler` / `Geçmiş` sekmelerinde arama.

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
