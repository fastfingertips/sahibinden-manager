# Proje Prensipleri

Bu belge, **Sahibinden Manager** geliştirme sürecinde karar alma ve kod inceleme ölçütü olarak kullanılan temel kuralları tanımlar.

1. **Sahibinden Arayüzüne Doğal Uyum**
   Eklenen butonlar, sütunlar, rozetler ve kenar çubuğu alanları Sahibinden'in mevcut tipografi, boşluk ve renk düzeniyle uyumlu olmalıdır. Sayfada yabancı bir katman gibi duran görsel kalabalıktan kaçınılır.

2. **Tam Türkçe Destek**
   Tüm arayüz metinleri, rozetler, zaman ifadeleri, uyarılar ve dışa aktarılan dosyalar (UTF-8 BOM dahil) eksiksiz Türkçe olmalıdır. Türkçe karakterler (`ğ, ü, ş, ı, ö, ç`) tüm arama, filtreleme ve sıralama akışlarında doğru işlenmelidir.

3. **Yerel Veri ve Sıfır Telemetri**
   Tüm kullanıcı verileri yalnızca tarayıcının yerel depolama alanında (`chrome.storage.local`) tutulur. Dış sunucuya veri aktarımı, analitik veya izinsiz ağ isteği eklenmez.

4. **Sade Varsayılanlar**
   Varsayılan kurulumda sayfayı kalabalıklaştıran görsel öğeler veya ilanları otomatik gizleyen filtreler kapalı gelir. Ekstra sütun ve rozetler yalnızca ilgili veri varsa görünür.

5. **Kritik İşlemlerde Onay**
   Geçmiş silme, sayaç sıfırlama, ayarları varsayılana döndürme ve yedek üzerine yazma gibi geri dönüşsüz işlemler mutlaka kullanıcı onayı ister.

6. **Taşınabilirlik ve Veri Sahipliği**
   Kullanıcının biriktirdiği ziyaret, not, eleme ve filtre verileri açık formatta (`.json` / `.csv`) dışa aktarılabilmeli ve tarayıcılar arasında birleştirilebilmelidir.

7. **Sayfayı Bozmama ve Ana Anahtar Kontrolü**
   Eklenti yalnızca `sahibinden.com` üzerinde çalışır, DOM değişimlerinde kendi öğelerini sonsuz döngüye sokmaz ve üst çubuktaki ana anahtarla istendiğinde tamamen devre dışı bırakılabilir.

8. **Site Erişim Güvenliği**
   Arka planda yoğun otomatik istek gönderip kullanıcı oturumunu kısıtlamaya sokacak yaklaşımlardan kaçınılır. İşlemler mümkün olduğunca mevcut sayfa DOM'u üzerinden ve kullanıcı tetiklemesiyle yürütülür.

9. **Yalın Dokümantasyon**
   Dokümantasyon ve arayüz metinleri abartısız, sade ve yalnızca gerçekte çalışan özellikleri anlatan bir dilde yazılır.
