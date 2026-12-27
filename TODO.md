# Yol Haritası ve Görev Listesi (TODO)

Bu belge **Sahibinden Manager** eklentisinin tamamlanan özelliklerini ve planlanan sonraki geliştirme aşamalarını takip eder.

---

## Tamamlanan Özellikler

### Liste ve Görünüm Yönetimi

- [x] **Kompakt Liste Modları:** Standart, Mini Resim (hover önizleme) ve Resimsiz görünümler.
- [x] **Sütun Gizleme ve Gösterme:** Arama tablosundaki sütunları sağ kenarlıklarından gizleme ve araç çubuğu menüsünden geri açma.
- [x] **Param Güvende İkon Daraltma:** "Param Güvende" etiketini ikon olarak daraltıp üzerine gelince genişletme.
- [x] **Fiyat Sütunu Isı Haritası:** Görünür ilanların fiyat sütununu ucuzdan pahalıya göre koşullu renklendirme.
- [x] **Yerel Araç Çubuğu Entegrasyonu:** Sayfa düzenini bozmadan arama sıralama çubuğuna entegre aksiyon butonları.
- [x] **Ayrı Filtreleme Penceresi:** Elenen, ziyaret edilen, yenilenmiş cihaz (Yepy) ve reklam satırlarını tek pencereden açıp kapatabilme.
- [x] **Kelime ve Kategori Hariç Tutma:** Sol kenar çubuğundan istenmeyen kelimeleri ve alt kategorileri gizleme.
- [x] **AJAX Sayfalama Desteği:** Sayfa yenilemeden geçiş yapılan arama sonuçlarında rozet ve butonların otomatik uygulanması.

### Takip, Eleme ve Notlar

- [x] **Ziyaret Geçmişi Takibi:** İlk/son ziyaret zamanı ve ziyaret sayısının yerel bellekte saklanması; yalnızca veri varsa açılan ayrı Takip sütununda rozet gösterimi.
- [x] **Tek Tıkla İlan Eleme:** Arama satırından ve detay sayfasından ilan eleme, eleme nedeni ekleme ve panelden arama/yönetme.
- [x] **Kişisel Not Defteri:** İlan detay sayfasında not alma/düzenleme, oluşturma ve düzenleme tarihleri takibi, listede rozet gösterimi.
- [x] **Ziyaret Edilmemişleri Toplu Açma:** Araç çubuğu butonu veya `U` klavye kısayoluyla incelenmemiş ilanları arka plan sekmelerinde açma.

### Medya, Dışa Aktarma ve Kullanıcı Deneyimi

- [x] **Fotoğraf İndirici ve Izgara Görünümü:** Ana fotoğraf, küçük resimler ve Mega Lightbox üzerinden indirme; küçük resimlerin ızgara düzeninde gösterimi.
- [x] **Arama Sonuçlarını CSV Dışa Aktarma:** Görünür ilanları tablo sütunları, linkler, notlar ve eleme nedenleriyle Excel uyumlu (UTF-8 BOM) `.csv` olarak indirme.
- [x] **Tek Tıkla Kopyalama Araçları:** İlan açıklaması, Soru-Cevap metinleri ve yapılandırılmış ilan verisinin Markdown formatında panoya kopyalanması.
- [x] **Soru-Cevap ve Fiyat Geçmişi:** Gizli soru-cevap yanıtlarını otomatik genişletme, kendi sorularını işaretleme ve fiyat geçmişi özet istatistikleri.
- [x] **Klavye Gezinimi:** Arama listelerinde `Yukarı/Aşağı` ok tuşları ve `Enter` (mevcut veya yeni sekmede) ile gezinme.
- [x] **Reklam & Yepy Temizliği:** Sponsorlu satırların ve yenilenmiş cihaz kutularının gizlenmesi, anlık filtre sayaçları.

### Yönetim, Yedekleme ve Altyapı

- [x] **Tam Sayfa Web Paneli ve Sistem Teması:** Popup yanında tarayıcı sekmesinde tam sayfa yönetim paneli; sistem temasına (`Açık`/`Koyu`) uyum.
- [x] **Ana Eklenti Anahtarı ve Varsayılana Dön:** Üst çubuktan eklentiyi geçici olarak kapatma/açma ve tüm ayarları sade varsayılanlara döndürme.
- [x] **Kritik İşlemlerde Onay:** Geçmiş temizleme, sayaç sıfırlama, ayar sıfırlama ve yedek üzerine yazma işlemlerinde onay adımı.
- [x] **Yedekleme ve Tarayıcılar Arası Birleştirme:** Ziyaret, not, eleme, yorum, filtre, sütun, sayaç ve ayarların `.json` olarak dışa aktarılması ve birden fazla dosyanın birleştirilmesi.
- [x] **Gizlilik, Prensipler ve Kalite Kapıları:** Sıfır telemetri (`PRIVACY.md`), proje kuralları (`PRINCIPLES.md`), Vitest, ESLint, Prettier, TypeScript, `jscpd` ve Chrome/Firefox derlemeleri.

---

## Planlanan Geliştirmeler (Backlog)

### Medya ve Dışa Aktarma

- [ ] **İlan Fotoğraflarını Toplu ZIP İndirme:** İlan detayındaki tüm görselleri tarayıcı içinde paketleyip tek dosya (`ilan-<id>.zip`) olarak indirme.

### Fiyat ve Pazar Analizi

- [x] **Yerel Fiyat Değişim Hafızası (Zero-Network):** Ziyaret edilen ilanların fiyatını yerel bellekte tutarak sonraki ziyaretlerde fiyat artış/düşüş farkını gösterme.
- [x] **Çoklu Sayfa Medyan / Ortalama Fiyat ve `TL/m²` Özeti:** Arama listelerinde min, medyan, %10–90 kırpılmış ortalama, kelepir eşiği ve emlak ilanlarında `TL/m²` birim fiyatı + kredi/amortisman hesabı.
- [x] **Döviz Karşılığı Gösterimi (Opsiyonel):** İlan fiyatının yanında USD/EUR karşılığını varsayılan kapalı, isteğe bağlı bir ayar olarak sunma.

### Filtreleme ve Önizleme

- [x] **Satıcı / Mağaza Gizleme:** Belirli satıcı veya mağazaların ilanlarını arama sonuçlarından gizleme.
- [ ] **Fiyat / KM Eşik Filtreleri:** Belirlenen alt/üst değerlere göre ilanları vurgulama veya gizleme.
- [x] **Sekme Açmadan Hızlı İlan Önizleme:** İsteğe bağlı `Önizle` butonuyla liste içinde ilan detaylarını ve teknik özellikleri önizleme.

### Ertelenen / İsteğe Bağlı

- [x] **Yerel Karanlık Mod (Dark Theme):** Sahibinden sayfaları için `document_start` aşamasında beyaz parlama olmadan çalışan koyu tema seçeneği.
- [ ] **BYOK İlan Özeti:** Kullanıcının kendi API anahtarıyla uzun ilan açıklamalarından yapılandırılmış hasar/boya/tramer özeti çıkarma.
- [x] **Mesajlaşma Güvenlik Kalkanı:** İlan mesajlaşma ekranında şüpheli harici ödeme/oltalama bağlantılarını görsel olarak uyarma.
