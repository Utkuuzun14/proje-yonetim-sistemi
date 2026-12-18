# Ekip dağılımı • 10 dakika

Slayt 17–24 arasında videoyu başlatıp konuşmayı kayıt üzerinde sürdürün.

## 1. Hakan • 00:00–00:07

Bir yazılım ekibinin görev atamasından teslim kontrolüne kadar yaptığı işi tek bir proje üzerinden göstereceğiz.

## 2. Hakan • 00:07–00:23

Projeyi yedi kişi yürüttük. Gereksinimleri müşteri temsilcimiz topladı. Arayüz, sunucu ve veri tarafını ayrı sorumlular geliştirdi. Test ve raporlama sorumlularımız da sonuçları kayıt altına aldı. Ben takvimi ve ekipler arası bağımlılıkları izledim.

## 3. Hakan • 00:23–00:34

İşin sorumlusu mesajlarda, son dosya bir klasörde, ilerleme bilgisi de başka bir tabloda kalabiliyor. SEK TECH bu bilgileri aynı proje ve görevlerle ilişkilendiriyor.

## 4. Hakan • 00:34–00:49

18 Aralık’ta depodaki tüm kayıtları saydık. 104 iş kartı ve 86 değişiklik önerisi var. Bunlardan 74’ü birleşti. Tek bir iş birden çok değişiklik gerektirebildiği için PR sayısını tamamlanan görev sayısı olarak kullanmıyoruz.

## 5. Hakan • 00:49–01:06

Dokuz sprint planladık. İlk MVP hedefimiz 8 Kasım’dı. v0.5 değişiklikleri 22 Kasım’da birleşti, kullanıcı kabulü ertesi gün gerçekleşti. Ek haftada üyelik ve güvenlik düzeltmelerini tamamladık. Final hedefimiz 21 Aralık.

## 6. Hakan • 01:06–01:24

Her hafta Projects panosunda kartın sahibini, bağımlılıkları ve bekleyen incelemeleri kontrol ettim. Üyelik ekranı için 179 numaralı kartı izledik. Ekip 185 numaralı PR’ı inceledi. Kontrollerden sonra değişiklik develop dalına girdi.

## 7. Hakan • 01:24–01:40

Özellikleri dondurduktan sonra yöneticinin ekip kuramadığını gördük. Karar 16 ile var olan üyelik API’sini arayüze taşıdık. Riski kontrol etmek için manuel kabul adımını tekrarladık. Abdulkahhar, kabul ölçütlerini anlatabilir misin?

## 8. Abdulkahhar • 01:40–02:05

Müşteri temsilcisi olarak ihtiyacı sınanabilir bir davranışa çevirdim. Örneğin proje yöneticisi bir üyeyi ekleyebilmeli. Yetkisiz kullanıcı aynı işlemi yapamamalı. SRS içindeki FR-05 bu ihtiyacı kayıt altına alıyor. Uygulamayı kabul ederken olumlu ve olumsuz senaryoları ayrı ayrı kontrol ediyoruz.

## 9. Abdulkahhar • 02:05–02:30

Demo senaryosunda önce yönetici bir proje açıyor. Sonra bir üye ekleyip görev atıyor. Üye kendi ekranından işi izliyor. Üyelik ekranı eklendikten sonra D2 adımı Chrome ve Firefox’ta tekrar sınandı. İki tarayıcıda da geçti. Mustafa, sunucu bu erişimi nasıl denetliyor?

## 10. Mustafa • 02:30–02:55

Kullanıcı React arayüzünde üye ekle dediğinde istemci Express API’ye istek gönderiyor. Denetleyici isteği alıyor, servis yetki kuralını uyguluyor, veri erişim katmanı PostgreSQL’e yazıyor. Bu ayrım sayesinde arayüz değişse de aynı erişim kurallarını koruyoruz.

## 11. Mustafa • 02:55–03:20

Oturum açıldığında sunucu parola özetini karşılaştırıyor. Başarılı girişte istemciye imzalı bir JWT dönüyor. Sonraki isteklerde kimliği doğrulayıp işlem için gerekli rolü veya üyeliği ayrıca kontrol ediyoruz. Arayüzde bir düğmeyi gizlemek erişimi korumaya tek başına yetmez.

## 12. Mustafa • 03:20–03:45

Swagger’da rapor uçlarını görüyoruz. Aşağıdaki çağrı üçüncü projenin seçili dönemdeki hareketlerini getiriyor. İki tarih de dahil. Yanıttaki üç açılış, üç bitiş farklı olaylar. Tarihleri ters verirsek sunucu isteği 400 ile reddeder. Buğra, verinin nasıl saklandığını anlatacak.

## 13. Buğra • 03:45–04:04

Sekiz tabloda kullanıcı, rol ve üyelik bilgisini görev verisinden ayırdık. Bir kullanıcı birden fazla projede yer alabilir. Üyelik tablosu bu ilişkiyi kuruyor. Görevin güncel durumu tasks içinde, önceki hareketleri ise ayrı geçmiş tablosunda saklanıyor.

## 14. Buğra • 04:04–04:22

Kanban’da kartı taşıdığımızda istemci PATCH isteği gönderir. Sunucu görevin durumunu değiştirir ve geçmişe bir satır ekler. İki yazma aynı işlemde yapılır. Geçmiş kaydı başarısız olursa durum da eski haline döner.

## 15. Buğra • 04:22–04:38

Çalışan veritabanını yeniden kurmak yerine sıralı SQL dosyaları uyguladık. Önce görev türü ve tarih kuralları, sonra dosya bağlantısı, ardından raporlama indeksleri geldi.

## 16. Buğra • 04:38–05:00

Docker Compose ile istemci, sunucu ve PostgreSQL’i birlikte başlatıyoruz. Veritabanı ve yüklenen dosyalar farklı kalıcı alanlarda tutuluyor. Staging üzerinde yedeği geri yükleyip hizmetin çalıştığını sınadık. Böylece yedeğin gerçekten okunabildiğini kontrol ettik. Ümit şimdi bu servisleri kullanan ekranları gösterecek.

## 17. Ümit • 05:00–05:18

React bileşenlerini TypeScript ile geliştirdik. Vite ile çalıştırıp derliyoruz. Yönetici hesabıyla giriş yapınca proje oluşturma ve üyelik seçenekleri açılıyor. Ekip üyesi yalnızca erişebildiği projeleri görüyor.

## 18. Ümit • 05:18–05:36

Yeni proje formunda ad, açıklama ve tarihleri belirliyoruz. Kayıttan sonra projenin ayrıntı ekranını açıyoruz. Bundan sonraki işlemler bu proje kimliğiyle ilerliyor.

## 19. Ümit • 05:36–05:54

Üye ekle ile kullanıcıyı seçiyoruz. Kaydettiğimizde kişi listede görünüyor. Yönetici gerektiğinde Çıkar seçeneğiyle üyeliği kaldırabiliyor. Bu işlem kullanıcının hesabını silmiyor.

## 20. Ümit • 05:54–06:15

Görevi oluşturup bir kişiye atıyoruz. Kartı Yapılacak sütunundan Devam ediyor sütununa taşıyoruz. Ayrıntıda yorumları ve önceki durumları görebiliyoruz. İş bittiğinde kart Tamamlandı sütununa geçiyor.

## 21. Ümit • 06:15–06:33

Takvim aynı projenin görevlerini günlere yerleştiriyor. Aylar arasında gezip hangi tarihte hangi işlerin çakıştığını görebiliyoruz.

## 22. Ümit • 06:33–06:51

Gantt görünümünde her satır bir görev. Çubuğun iki ucu başlangıç ve bitiş tarihini gösteriyor. Bu sürümde çizelge salt okunur. Tarihi görev formundan değiştiriyoruz.

## 23. Ümit • 06:51–07:13

Dosyayı proje üzerinden seçip yüklüyoruz. İstersek belirli bir göreve bağlayabiliyoruz. Sunucu tür ve boyutu denetliyor. Listeden indirirken de proje erişimini tekrar kontrol ediyor.

## 24. Ümit • 07:13–07:40

Şimdi sabit verili Etkinlik Sitesi’ne geçiyorum. On görevin dördü tamamlanmış, üçü gecikmiş. Kişi tablosunda iş dağılımını, tarih filtresinde o dönemdeki hareketleri görüyoruz. Proje yüzdesiyle haftalık kapanış sayısı farklı ölçüler. Utku, bu akışları nasıl test ettik?

## 25. Utku • 07:40–08:12

Birim testlerinde hesaplama kurallarını, entegrasyonda ise API’nin veritabanıyla birlikte verdiği sonucu kontrol ediyoruz. Playwright kullanıcı gibi tarayıcıyı açıp üye ekleme dahil tam akışı çalıştırıyor. GitHub Actions üzerinde sunucu, istemci ve Compose kontrolleri ayrı çalışıyor. Ekranda son develop koşusunun gerçek işlerini ve test çıktılarını görüyorsunuz.

## 26. Utku • 08:12–08:45

17 Aralık develop koşusunda 289 sunucu, 108 istemci ve 25 Chromium testi geçti. Yedi planlı testi bu toplama katmadık. Sunucu satır kapsamı yüzde 98,1. Dal kapsamının daha düşük olması bazı koşulların tüm alternatiflerini çalıştırmadığımızı gösteriyor. Manuel kabulü ayrı izledik. Mert, teslim kayıtlarını özetleyecek.

## 27. Mert • 08:45–09:27

Haftalık raporlarda yalnızca biten işleri sıralamadık. Her teslimi sorumlusu ve GitHub kaydıyla eşleştirip gelecek haftaya kalan bağımlılıkları yazdık. Örneğin üyelik ekranı 12 Aralık’ta incelemedeydi. 14 Aralık’ta birleşti. 15 Aralık’ta kullanıcı kontrolü tamamlandı. Bunlar üç ayrı aşama. İlk dokuz rapor sprintleri, onuncu rapor uzatma haftasını kapsıyor. Test sonuçlarını sürüm bilgisiyle, kullanım adımlarını da kılavuzda topladık. Böylece ürünü devralan kişi hem nasıl kullanacağını hem de hangi kontrollerden geçtiğini görebiliyor.

## 28. Mert • 09:27–10:00

Proje sonunda kullanıcı ve rol yönetimi, görev takibi, zaman planlama, dosya paylaşımı ve raporlama aynı uygulamada çalışıyor. Teslim paketinde kurulum ve mimari belgeleri, API sözleşmesi, kullanıcı kılavuzu, test raporları ve gerçek ekran kayıtları var. Ekibin planlama kararlarından çalışan ürüne kadar izlediği süreci sizlerle paylaştık. Bizi dinlediğiniz için teşekkür ederiz.
