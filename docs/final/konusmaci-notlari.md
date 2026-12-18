# SEK TECH • 10 dakika

## 1. Hakan  ·  00:00–00:12

Bir ekip sohbetinde 47 mesaj geriye gidip bir işin kimde olduğunu aradınız mı? Biz bu soruya tek bir kartla yanıt vermek istedik.

## 2. Hakan  ·  00:12–00:27

Projeyi yedi kişi yürüttük. Gereksinimleri müşteri temsilcimiz topladı. Arayüz, sunucu ve veri tarafını ayrı sorumlular geliştirdi. Test ve raporlama sorumlularımız da sonuçları kayıt altına aldı. Ben takvimi ve ekipler arası bağımlılıkları izledim.

## 3. Hakan  ·  00:27–00:44

Önce ekibin neye ihtiyacı olduğunu belirledik. Sonra ekranları ve veri yapısını tasarladık. İlk çalışan sürümden sonra kullanıcı geri bildirimlerine ve teslim kontrollerine odaklandık.

## 4. Hakan  ·  00:44–00:59

18 Aralık’ta depodaki tüm kayıtları saydık. 104 iş kartı ve 86 değişiklik önerisi var. Bunlardan 74’ü birleşti. Tek bir iş birden çok değişiklik gerektirebildiği için PR sayısını tamamlanan görev sayısı olarak kullanmıyoruz.

## 5. Hakan  ·  00:59–01:21

İlk çalışan sürümümüz 22 Kasım’da birleşti ve ertesi gün yedi kullanıcı senaryosunu geçti. 29 Kasım’da yeni özellikleri durdurduk. 9 Aralık’ta sürüm adayını hazırladık. Üyelik kontrolünü 15 Aralık’ta Chrome ve Firefox üzerinde tamamladık.

## 6. Hakan  ·  01:21–01:35

İşin sorumlusu mesajlarda, son dosya bir klasörde, ilerleme bilgisi de başka bir tabloda kalabiliyor. SEK TECH bu bilgileri aynı proje ve görevlerle ilişkilendiriyor.

## 7. Hakan  ·  01:35–01:55

Her hafta Projects panosunda kartın sahibini, bağımlılıkları ve bekleyen incelemeleri kontrol ettim. Üyelik ekranı için 179 numaralı kartı izledik. Ekip 185 numaralı PR’ı inceledi. Kontrollerden sonra değişiklik develop dalına girdi.

## 8. Abdulkahhar  ·  01:55–02:25

Müşteri temsilcisi olarak ihtiyacı sınanabilir bir davranışa çevirdim. Örneğin proje yöneticisi bir üyeyi ekleyebilmeli. Yetkisiz kullanıcı aynı işlemi yapamamalı. SRS içindeki FR-05 bu ihtiyacı kayıt altına alıyor. Uygulamayı kabul ederken olumlu ve olumsuz senaryoları ayrı ayrı kontrol ediyoruz.

## 9. Abdulkahhar  ·  02:25–03:00

Pazartesi dersten sonra işleri paylaştık ve kartların sorumlularını belirledik. Çarşamba günü panoya bakıp gecikme riskini değerlendirdik. Gerekli olduğunda cumaya kadar ek süre verdik. Cuma günü sonucu kabul ölçütüyle karşılaştırıp tamamlanan işleri kapattık.

## 10. Mustafa  ·  03:00–04:00

Bir yönetici görev oluşturduğunda React formdaki bilgileri Express API’ye gönderiyor. Sunucu önce oturumun geçerli olup olmadığını kontrol ediyor. Sonra kullanıcının o projede işlem yapma yetkisine bakıyor. Örneğin başka bir projenin kimliğini yazmak o projeye erişim sağlamıyor. Yetki ve veri kontrolleri geçerse sunucu görevi PostgreSQL’e kaydediyor. Kaydedilen görev, kimliğiyle birlikte arayüze dönüyor ve Kanban panosunda kart olarak görünüyor. Şimdi bu kartın hangi bilgilerle ilişkili olduğuna bakalım.

## 11. Buğra  ·  04:00–05:00

Veritabanının merkezinde proje ve görev var. Bir kullanıcı birden fazla projede yer alabiliyor. Üyelik kaydı, hangi kişinin hangi projeye bağlı olduğunu gösteriyor. Örneğin bir afiş hazırlama görevini bir ekip üyesine atayabiliriz. Ekip o görev altında yorum yapabilir ve tasarım dosyasını paylaşabilir. Kartı tamamlandı sütununa taşıdığımızda hem güncel durumu hem de önceki hareketleri görebiliriz. Bu ilişkiler sayesinde rapor, yalnızca seçtiğimiz projenin görevlerini sayar. Şimdi bunu ekranda görelim.

## 12. Ümit  ·  05:00–05:18

React bileşenlerini TypeScript ile geliştirdik. Vite ile çalıştırıp derliyoruz. Yönetici hesabıyla giriş yapınca proje oluşturma ve üyelik seçenekleri açılıyor. Ekip üyesi yalnızca erişebildiği projeleri görüyor.

## 13. Ümit  ·  05:18–05:36

Yeni proje formunda ad, açıklama ve tarihleri belirliyoruz. Kayıttan sonra projenin ayrıntı ekranını açıyoruz. Bundan sonraki işlemler bu proje kimliğiyle ilerliyor.

## 14. Ümit  ·  05:36–05:54

Üye ekle ile kullanıcıyı seçiyoruz. Kaydettiğimizde kişi listede görünüyor. Yönetici gerektiğinde Çıkar seçeneğiyle üyeliği kaldırabiliyor. Bu işlem kullanıcının hesabını silmiyor.

## 15. Ümit  ·  05:54–06:15

Görevi oluşturup bir kişiye atıyoruz. Kartı Yapılacak sütunundan Devam ediyor sütununa taşıyoruz. Ayrıntıda yorumları ve önceki durumları görebiliyoruz. İş bittiğinde kart Tamamlandı sütununa geçiyor.

## 16. Ümit  ·  06:15–06:33

Takvim aynı projenin görevlerini günlere yerleştiriyor. Aylar arasında gezip hangi tarihte hangi işlerin çakıştığını görebiliyoruz.

## 17. Ümit  ·  06:33–06:51

Gantt görünümünde her satır bir görev. Çubuğun iki ucu başlangıç ve bitiş tarihini gösteriyor. Bu sürümde çizelge salt okunur. Tarihi görev formundan değiştiriyoruz.

## 18. Ümit  ·  06:51–07:13

Dosyayı proje üzerinden seçip yüklüyoruz. İstersek belirli bir göreve bağlayabiliyoruz. Sunucu tür ve boyutu denetliyor. Listeden indirirken de proje erişimini tekrar kontrol ediyor.

## 19. Ümit  ·  07:13–07:40

Şimdi sabit verili Etkinlik Sitesi’ne geçiyorum. On görevin dördü tamamlanmış, üçü gecikmiş. Kişi tablosunda iş dağılımını, tarih filtresinde o dönemdeki hareketleri görüyoruz. Proje yüzdesiyle haftalık kapanış sayısı farklı ölçüler. Utku, bu akışları nasıl test ettik?

## 20. Utku  ·  07:40–08:12

Birim testlerinde hesaplama kurallarını, entegrasyonda ise API’nin veritabanıyla birlikte verdiği sonucu kontrol ediyoruz. Playwright kullanıcı gibi tarayıcıyı açıp üye ekleme dahil tam akışı çalıştırıyor. GitHub Actions üzerinde sunucu, istemci ve Compose kontrolleri ayrı çalışıyor. Ekranda son develop koşusunun gerçek işlerini ve test çıktılarını görüyorsunuz.

## 21. Utku  ·  08:12–08:45

17 Aralık develop koşusunda 289 sunucu, 108 istemci ve 25 Chromium testi geçti. Yedi planlı testi bu toplama katmadık. Sunucu satır kapsamı yüzde 98,1. Dal kapsamının daha düşük olması bazı koşulların tüm alternatiflerini çalıştırmadığımızı gösteriyor. Manuel kabulü ayrı izledik. Mert, teslim kayıtlarını özetleyecek.

## 22. Mert  ·  08:45–09:27

Haftalık raporlarda yalnızca biten işleri sıralamadık. Her teslimi sorumlusu ve GitHub kaydıyla eşleştirip gelecek haftaya kalan bağımlılıkları yazdık. Örneğin üyelik ekranı 12 Aralık’ta incelemedeydi. 14 Aralık’ta birleşti. 15 Aralık’ta kullanıcı kontrolü tamamlandı. Bunlar üç ayrı aşama. İlk dokuz rapor sprintleri, onuncu rapor uzatma haftasını kapsıyor. Test sonuçlarını sürüm bilgisiyle, kullanım adımlarını da kılavuzda topladık. Böylece ürünü devralan kişi hem nasıl kullanacağını hem de hangi kontrollerden geçtiğini görebiliyor.

## 23. Mert  ·  09:27–10:00

Proje sonunda kullanıcı ve rol yönetimi, görev takibi, zaman planlama, dosya paylaşımı ve raporlama aynı uygulamada çalışıyor. Teslim paketinde kurulum ve mimari belgeleri, API sözleşmesi, kullanıcı kılavuzu, test raporları ve gerçek ekran kayıtları var. Ekibin planlama kararlarından çalışan ürüne kadar izlediği süreci sizlerle paylaştık. Bizi dinlediğiniz için teşekkür ederiz.
