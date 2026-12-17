# SEK TECH • 21 Aralık 2026

[Sunum](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Ekip planı](konusmaci-notlari.md)

## 1. YAZILIM PROJE YÖNETİMİ FİNAL SUNUMU

Bir yazılım ekibinin görev atamasından teslim kontrolüne kadar yaptığı işi tek bir proje üzerinden göstereceğiz.

21 Aralık 2026

## 2. SEK TECH ekibi ve görev dağılımı

Projeyi yedi kişi yürüttük. Gereksinimleri müşteri temsilcimiz topladı. Arayüz, sunucu ve veri tarafını ayrı sorumlular geliştirdi. Test ve raporlama sorumlularımız da sonuçları kayıt altına aldı. Ben takvimi ve ekipler arası bağımlılıkları izledim.

[Proje Yol Haritası ve Görev Dağılımı Raporu    /    s. 5–6, Şekil 2 ve Bölüm 3.1](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/docs/yol-haritasi.pdf)

## 3. Bir işin son durumunu nereden öğreniriz?

İşin sorumlusu mesajlarda, son dosya bir klasörde, ilerleme bilgisi de başka bir tabloda kalabiliyor. SEK TECH bu bilgileri aynı proje ve görevlerle ilişkilendiriyor.

SEK TECH, yazılım ekiplerinin görevleri, belgeleri ve ilerlemeyi tek projede izlediği bir web uygulamasıdır.

## 4. MVP gecikince teslim planı değişti

Dokuz sprint planladık. İlk MVP hedefimiz 8 Kasım’dı. v0.5 değişiklikleri 22 Kasım’da birleşti, kullanıcı kabulü ertesi gün gerçekleşti. Ek haftada üyelik ve güvenlik düzeltmelerini tamamladık. Final hedefimiz 21 Aralık.

[İlk yol haritası    /    5 Ekim–6 Aralık 2026, dokuz sprint](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/docs/yol-haritasi.pdf)

## 5. Üyelik kartı incelemeden nasıl geçti?

Her hafta kartın sorumlusunu ve bağımlılıklarını kontrol ettik. Örneğin 179 numaralı üyelik kartı için 185 numaralı PR açıldı. Akran incelemesi ve otomatik kontrollerden sonra değişiklik develop dalına girdi. Sonucu haftalık raporda izledik.

[GitHub CLI    /    Projects panosundan seçili işler ve PR inceleme kaydı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/185)

## 6. Üyelik ekranı için kapsam istisnası

Özellikleri dondurduktan sonra yöneticinin ekip kuramadığını gördük. Karar 16 ile var olan üyelik API’sini arayüze taşıdık. Riski kontrol etmek için manuel kabul adımını tekrarladık. Abdulkahhar, kabul ölçütlerini anlatabilir misin?

[Karar 16    /    9 Aralık 2026, GitHub #168](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/168#issuecomment-7553547708)

## 7. Bir kullanıcı ihtiyacını nasıl sınadık?

Müşteri temsilcisi olarak ihtiyacı sınanabilir bir davranışa çevirdim. Örneğin proje yöneticisi bir üyeyi ekleyebilmeli. Yetkisiz kullanıcı aynı işlemi yapamamalı. SRS içindeki FR-05 bu ihtiyacı kayıt altına alıyor. Uygulamayı kabul ederken olumlu ve olumsuz senaryoları ayrı ayrı kontrol ediyoruz.

[SRS v1.1    /    Seçili işlevsel gereksinimler](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/docs/SEK_TECH_SRS_v1.1.md)

## 8. Üyelik senaryosu iki tarayıcıda da geçti

Demo senaryosunda önce yönetici bir proje açıyor. Sonra bir üye ekleyip görev atıyor. Üye kendi ekranından işi izliyor. Üyelik ekranı eklendikten sonra D2 adımını Chrome ve Firefox’ta tekrar denedim. İki tarayıcıda da geçti. Mustafa, sunucu bu erişimi nasıl denetliyor?

[Manuel D2 sonucu    /    15 Aralık, develop 921621f](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/181)

## 9. Erişim kararını sunucu veriyor

Kullanıcı React arayüzünde üye ekle dediğinde istemci Express API’ye istek gönderiyor. Denetleyici isteği alıyor, servis yetki kuralını uyguluyor, veri erişim katmanı PostgreSQL’e yazıyor. Bu ayrım sayesinde arayüz değişse de aynı erişim kurallarını koruyoruz.

[Sistem mimarisi ve veri akışı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/docs/final/mimari-anlatimi.md)

## 10. Oturum ve işlem yetkisi ayrı denetlenir

Oturum açıldığında sunucu parola özetini karşılaştırıyor. Başarılı girişte istemciye imzalı bir JWT dönüyor. Sonraki isteklerde kimliği doğrulayıp işlem için gerekli rolü veya üyeliği ayrıca kontrol ediyoruz. Arayüzde bir düğmeyi gizlemek erişimi korumaya tek başına yetmez.

[REST uçları ve erişim kuralları    /    OpenAPI](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/server/src/docs/openapi.yaml)

## 11. Swagger’da tarih aralığı sorgusu

Swagger’da rapor uçlarını görüyoruz. Aşağıdaki çağrı üçüncü projenin seçili dönemdeki hareketlerini getiriyor. İki tarih de dahil. Yanıttaki üç açılış, üç bitiş farklı olaylar. Tarihleri ters verirsek sunucu isteği 400 ile reddeder. Buğra, verinin nasıl saklandığını anlatacak.

[Gerçek API kaydı    /    Etkinlik Sitesi, 8–14 Aralık 2026](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/aafc0375594afa91546dd3368f81351d964f80d3/docs/final/rapor-api-14-aralik.json)

## 12. Sekiz tablonun merkezinde proje ve görev var

Sekiz tabloda kullanıcı, rol ve üyelik bilgisini görev verisinden ayırdık. Bir kullanıcı birden fazla projede yer alabilir. Üyelik tablosu bu ilişkiyi kuruyor. Görevin güncel durumu tasks içinde, önceki hareketleri ise ayrı geçmiş tablosunda saklanıyor.

[PostgreSQL    /    Seçili ilişkiler, ok yönünde birden çoğa](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/database/init.sql)

## 13. Şemayı dört adımda geliştirdik

Çalışan veritabanını yeniden kurmak yerine sıralı SQL dosyaları uyguladık. Önce görev türü ve tarih kuralları, sonra dosya bağlantısı, ardından raporlama indeksleri geldi. Durum ve geçmiş kaydını aynı işlemde güncelleyerek tutarlılığı koruyoruz.

[Sıralı SQL dosyaları    /    database/migrations](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/database/migrations/README.md)

## 14. Yedeği geri yükleyerek sınadık

Docker Compose ile istemci, sunucu ve PostgreSQL’i birlikte başlatıyoruz. Veritabanı ve yüklenen dosyalar farklı kalıcı alanlarda tutuluyor. Staging üzerinde yedeği geri yükleyip hizmetin çalıştığını sınadık. Böylece yedeğin gerçekten okunabildiğini kontrol ettik. Ümit şimdi bu servisleri kullanan ekranları gösterecek.

[Staging çalışması    /    17 Aralık 2026](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/50067214421)

## 15. Girişten sonra rol, görünür işlemleri belirler

React bileşenlerini TypeScript ile geliştirdik. Vite ile çalıştırıp derliyoruz. Yönetici hesabıyla giriş yapınca proje oluşturma ve üyelik seçenekleri açılıyor. Ekip üyesi yalnızca erişebildiği projeleri görüyor.

[MP4   /   10,5 sn     •     Yönetici oturumu     /     v3/giris.mp4](v3/giris.mp4)

## 16. Yeni proje, ekibin ortak çalışma alanı

Yeni proje formunda ad, açıklama ve tarihleri belirliyoruz. Kayıttan sonra projenin ayrıntı ekranını açıyoruz. Bundan sonraki işlemler bu proje kimliğiyle ilerliyor.

[MP4   /   10,5 sn     •     Yeni proje formu     /     v3/proje.mp4](v3/proje.mp4)

## 17. Yönetici proje üyeliğini düzenler

Üye ekle ile kullanıcıyı seçiyoruz. Kaydettiğimizde kişi listede görünüyor. Yönetici gerektiğinde Çıkar seçeneğiyle üyeliği kaldırabiliyor. Bu işlem kullanıcının hesabını silmiyor.

[MP4   /   11 sn     •     Üye ekleme     /     v3/uye.mp4](v3/uye.mp4)

## 18. Kanban kartı işin durumunu gösterir

Görevi oluşturup bir kişiye atıyoruz. Kartı Yapılacak sütunundan Devam ediyor sütununa taşıyoruz. Ayrıntıda yorumları ve önceki durumları görebiliyoruz. İş bittiğinde kart Tamamlandı sütununa geçiyor.

[MP4   /   14 sn     •     Kanban hareketi     /     v3/kanban.mp4](v3/kanban.mp4)

## 19. Takvim aynı güne denk gelen işleri gösterir

Takvim aynı projenin görevlerini günlere yerleştiriyor. Aylar arasında gezip hangi tarihte hangi işlerin çakıştığını görebiliyoruz.

[MP4   /   10,8 sn     •     Takvim görünümü     /     v3/takvim.mp4](v3/takvim.mp4)

## 20. Gantt görünümünde görev süreleri

Gantt görünümünde her satır bir görev. Çubuğun iki ucu başlangıç ve bitiş tarihini gösteriyor. Bu sürümde çizelge salt okunur. Tarihi görev formundan değiştiriyoruz.

[MP4   /   11,2 sn     •     Gantt görünümü     /     v3/gantt.mp4](v3/gantt.mp4)

## 21. Dosya paylaşımı proje erişimine bağlı

Dosyayı proje üzerinden seçip yüklüyoruz. İstersek belirli bir göreve bağlayabiliyoruz. Sunucu tür ve boyutu denetliyor. Listeden indirirken de proje erişimini tekrar kontrol ediyor.

[MP4   /   15 sn     •     PDF yükleme     /     v3/dosya.mp4](v3/dosya.mp4)

## 22. Etkinlik Sitesi’nde 10 görevden 4’ü tamamlandı

Şimdi sabit verili Etkinlik Sitesi’ne geçiyorum. On görevin dördü tamamlanmış, üçü gecikmiş. Kişi tablosunda iş dağılımını, tarih filtresinde o dönemdeki hareketleri görüyoruz. Proje yüzdesiyle haftalık kapanış sayısı farklı ölçüler. Utku, bu akışları nasıl test ettik?

[MP4   /   19 sn     •     Üç rapor görünümü     /     v3/rapor.mp4](v3/rapor.mp4)

## 23. Testler üç düzeyde çalışıyor

Birim testlerinde hesaplama kurallarını, entegrasyonda ise API’nin veritabanıyla birlikte verdiği sonucu kontrol ediyoruz. Playwright kullanıcı gibi tarayıcıyı açıp üye ekleme dahil tam akışı çalıştırıyor. GitHub Actions üzerinde sunucu, istemci ve Compose kontrolleri ayrı çalışıyor. Ekranda son develop koşusunun gerçek işlerini ve test çıktılarını görüyorsunuz.

[GitHub CLI    /    Actions 50067217081 ve test günlüklerinden seçili satırlar](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/50067217081)

## 24. Çalıştırılan 422 otomatik testin tamamı geçti

17 Aralık develop koşusunda 289 sunucu, 108 istemci ve 25 Chromium testi geçti. Yedi planlı testi bu toplama katmadık. Sunucu satır kapsamı yüzde 98,1. Dal kapsamının daha düşük olması bazı koşulların tüm alternatiflerini çalıştırmadığımızı gösteriyor. Manuel kabulü ayrı izledik. Mert, teslim kayıtlarını özetleyecek.

[develop bff9505    /    CI 50067217081    /    Yedi todo kapsam dışında](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/50067217081)

## 25. On haftalık rapor, kararları teslimlere bağlıyor

Haftalık raporlarda yalnızca biten işleri sıralamadık. Her teslimi sorumlusu ve GitHub kaydıyla eşleştirip gelecek haftaya kalan bağımlılıkları yazdık. Örneğin üyelik ekranı 12 Aralık’ta incelemedeydi. 14 Aralık’ta birleşti. 15 Aralık’ta kullanıcı kontrolü tamamlandı. Bunlar üç ayrı aşama. İlk dokuz rapor sprintleri, onuncu rapor uzatma haftasını kapsıyor. Test sonuçlarını sürüm bilgisiyle, kullanım adımlarını da kılavuzda topladık. Böylece ürünü devralan kişi hem nasıl kullanacağını hem de hangi kontrollerden geçtiğini görebiliyor.

[Rapor 10    /    7–12 Aralık ve 14 Aralık güncellemesi](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/bff95054c223fe3f32ad49b094711f4ba143a5f0/docs/sprints/rapor-10.pdf)

## 26. 06 KAPANIŞ

Proje sonunda kullanıcı ve rol yönetimi, görev takibi, zaman planlama, dosya paylaşımı ve raporlama aynı uygulamada çalışıyor. Teslim paketinde kurulum ve mimari belgeleri, API sözleşmesi, kullanıcı kılavuzu, test raporları ve gerçek ekran kayıtları var. Ekibin planlama kararlarından çalışan ürüne kadar izlediği süreci sizlerle paylaştık. Bizi dinlediğiniz için teşekkür ederiz.

SEK TECH     /     Yazılım Proje Yönetimi     /     21 Aralık 2026
