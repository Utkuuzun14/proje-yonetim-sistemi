# SEK TECH • 21 Aralık 2026

[Sunum](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Ekip planı](konusmaci-notlari.md)

## 1. SEK TECH                                             21 ARALIK 2026

Bir yazılım ekibinin görev atamasından teslim kontrolüne kadar yaptığı işi tek bir proje üzerinden göstereceğiz.

## 2. SEK TECH ekibi

Projeyi yedi kişi yürüttük. Gereksinimleri müşteri temsilcimiz topladı. Arayüz, sunucu ve veri tarafını ayrı sorumlular geliştirdi. Test ve raporlama sorumlularımız da sonuçları kayıt altına aldı. Ben takvimi ve ekipler arası bağımlılıkları izledim.

## 3. Görev kimde, ne zaman bitecek?

İşin sorumlusu mesajlarda, son dosya bir klasörde, ilerleme bilgisi de başka bir tabloda kalabiliyor. SEK TECH bu bilgileri aynı proje ve görevlerle ilişkilendiriyor.

## 4. GitHub’da proje boyunca açılan kayıtlar

18 Aralık’ta depodaki tüm kayıtları saydık. 104 iş kartı ve 86 değişiklik önerisi var. Bunlardan 74’ü birleşti. Tek bir iş birden çok değişiklik gerektirebildiği için PR sayısını tamamlanan görev sayısı olarak kullanmıyoruz.

## 5. İlk sürüm hedefi iki hafta kaydı

Dokuz sprint planladık. İlk MVP hedefimiz 8 Kasım’dı. v0.5 değişiklikleri 22 Kasım’da birleşti, kullanıcı kabulü ertesi gün gerçekleşti. Ek haftada üyelik ve güvenlik düzeltmelerini tamamladık. Final hedefimiz 21 Aralık.

## 6. Bir kartı teslimata kadar nasıl izledik?

Her hafta Projects panosunda kartın sahibini, bağımlılıkları ve bekleyen incelemeleri kontrol ettim. Üyelik ekranı için 179 numaralı kartı izledik. Ekip 185 numaralı PR’ı inceledi. Kontrollerden sonra değişiklik develop dalına girdi.

## 7. Özellikleri dondurduk. Üyelik neden eklendi?

Özellikleri dondurduktan sonra yöneticinin ekip kuramadığını gördük. Karar 16 ile var olan üyelik API’sini arayüze taşıdık. Riski kontrol etmek için manuel kabul adımını tekrarladık. Abdulkahhar, kabul ölçütlerini anlatabilir misin?

## 8. Kimler proje ekibini değiştirebilir?

Müşteri temsilcisi olarak ihtiyacı sınanabilir bir davranışa çevirdim. Örneğin proje yöneticisi bir üyeyi ekleyebilmeli. Yetkisiz kullanıcı aynı işlemi yapamamalı. SRS içindeki FR-05 bu ihtiyacı kayıt altına alıyor. Uygulamayı kabul ederken olumlu ve olumsuz senaryoları ayrı ayrı kontrol ediyoruz.

## 9. Üyeliği iki tarayıcıda sınadık

Demo senaryosunda önce yönetici bir proje açıyor. Sonra bir üye ekleyip görev atıyor. Üye kendi ekranından işi izliyor. Üyelik ekranı eklendikten sonra D2 adımı Chrome ve Firefox’ta tekrar sınandı. İki tarayıcıda da geçti. Mustafa, sunucu bu erişimi nasıl denetliyor?

## 10. Üye ekleme isteği sunucuya nasıl ulaşır?

Kullanıcı React arayüzünde üye ekle dediğinde istemci Express API’ye istek gönderiyor. Denetleyici isteği alıyor, servis yetki kuralını uyguluyor, veri erişim katmanı PostgreSQL’e yazıyor. Bu ayrım sayesinde arayüz değişse de aynı erişim kurallarını koruyoruz.

## 11. Oturum açmak hangi yetkileri verir?

Oturum açıldığında sunucu parola özetini karşılaştırıyor. Başarılı girişte istemciye imzalı bir JWT dönüyor. Sonraki isteklerde kimliği doğrulayıp işlem için gerekli rolü veya üyeliği ayrıca kontrol ediyoruz. Arayüzde bir düğmeyi gizlemek erişimi korumaya tek başına yetmez.

## 12. 8–14 Aralık’ta kaç görev tamamlandı?

Swagger’da rapor uçlarını görüyoruz. Aşağıdaki çağrı üçüncü projenin seçili dönemdeki hareketlerini getiriyor. İki tarih de dahil. Yanıttaki üç açılış, üç bitiş farklı olaylar. Tarihleri ters verirsek sunucu isteği 400 ile reddeder. Buğra, verinin nasıl saklandığını anlatacak.

## 13. Sekiz tablo arasındaki ilişkiler

Sekiz tabloda kullanıcı, rol ve üyelik bilgisini görev verisinden ayırdık. Bir kullanıcı birden fazla projede yer alabilir. Üyelik tablosu bu ilişkiyi kuruyor. Görevin güncel durumu tasks içinde, önceki hareketleri ise ayrı geçmiş tablosunda saklanıyor.

## 14. Kartı taşıdığımızda iki kayıt değişir

Kanban’da kartı taşıdığımızda istemci PATCH isteği gönderir. Sunucu görevin durumunu değiştirir ve geçmişe bir satır ekler. İki yazma aynı işlemde yapılır. Geçmiş kaydı başarısız olursa durum da eski haline döner.

## 15. Veritabanını dört adımda geliştirdik

Çalışan veritabanını yeniden kurmak yerine sıralı SQL dosyaları uyguladık. Önce görev türü ve tarih kuralları, sonra dosya bağlantısı, ardından raporlama indeksleri geldi.

## 16. Yedeği geri yükleyip uygulamayı sınadık

Docker Compose ile istemci, sunucu ve PostgreSQL’i birlikte başlatıyoruz. Veritabanı ve yüklenen dosyalar farklı kalıcı alanlarda tutuluyor. Staging üzerinde yedeği geri yükleyip hizmetin çalıştığını sınadık. Böylece yedeğin gerçekten okunabildiğini kontrol ettik. Ümit şimdi bu servisleri kullanan ekranları gösterecek.

## 17. 05    /    FRONTEND     •     1 / 8

React bileşenlerini TypeScript ile geliştirdik. Vite ile çalıştırıp derliyoruz. Yönetici hesabıyla giriş yapınca proje oluşturma ve üyelik seçenekleri açılıyor. Ekip üyesi yalnızca erişebildiği projeleri görüyor.

## 18. 05    /    FRONTEND     •     2 / 8

Yeni proje formunda ad, açıklama ve tarihleri belirliyoruz. Kayıttan sonra projenin ayrıntı ekranını açıyoruz. Bundan sonraki işlemler bu proje kimliğiyle ilerliyor.

## 19. 05    /    FRONTEND     •     3 / 8

Üye ekle ile kullanıcıyı seçiyoruz. Kaydettiğimizde kişi listede görünüyor. Yönetici gerektiğinde Çıkar seçeneğiyle üyeliği kaldırabiliyor. Bu işlem kullanıcının hesabını silmiyor.

## 20. 05    /    FRONTEND     •     4 / 8

Görevi oluşturup bir kişiye atıyoruz. Kartı Yapılacak sütunundan Devam ediyor sütununa taşıyoruz. Ayrıntıda yorumları ve önceki durumları görebiliyoruz. İş bittiğinde kart Tamamlandı sütununa geçiyor.

## 21. 05    /    FRONTEND     •     5 / 8

Takvim aynı projenin görevlerini günlere yerleştiriyor. Aylar arasında gezip hangi tarihte hangi işlerin çakıştığını görebiliyoruz.

## 22. 05    /    FRONTEND     •     6 / 8

Gantt görünümünde her satır bir görev. Çubuğun iki ucu başlangıç ve bitiş tarihini gösteriyor. Bu sürümde çizelge salt okunur. Tarihi görev formundan değiştiriyoruz.

## 23. 05    /    FRONTEND     •     7 / 8

Dosyayı proje üzerinden seçip yüklüyoruz. İstersek belirli bir göreve bağlayabiliyoruz. Sunucu tür ve boyutu denetliyor. Listeden indirirken de proje erişimini tekrar kontrol ediyor.

## 24. 05    /    FRONTEND     •     8 / 8

Şimdi sabit verili Etkinlik Sitesi’ne geçiyorum. On görevin dördü tamamlanmış, üçü gecikmiş. Kişi tablosunda iş dağılımını, tarih filtresinde o dönemdeki hareketleri görüyoruz. Proje yüzdesiyle haftalık kapanış sayısı farklı ölçüler. Utku, bu akışları nasıl test ettik?

## 25. Üç düzeyde neyi sınadık?

Birim testlerinde hesaplama kurallarını, entegrasyonda ise API’nin veritabanıyla birlikte verdiği sonucu kontrol ediyoruz. Playwright kullanıcı gibi tarayıcıyı açıp üye ekleme dahil tam akışı çalıştırıyor. GitHub Actions üzerinde sunucu, istemci ve Compose kontrolleri ayrı çalışıyor. Ekranda son develop koşusunun gerçek işlerini ve test çıktılarını görüyorsunuz.

## 26. Çalıştırılan tüm testler geçti

17 Aralık develop koşusunda 289 sunucu, 108 istemci ve 25 Chromium testi geçti. Yedi planlı testi bu toplama katmadık. Sunucu satır kapsamı yüzde 98,1. Dal kapsamının daha düşük olması bazı koşulların tüm alternatiflerini çalıştırmadığımızı gösteriyor. Manuel kabulü ayrı izledik. Mert, teslim kayıtlarını özetleyecek.

## 27. 10 haftalık raporda teslimleri nasıl izledik?

Haftalık raporlarda yalnızca biten işleri sıralamadık. Her teslimi sorumlusu ve GitHub kaydıyla eşleştirip gelecek haftaya kalan bağımlılıkları yazdık. Örneğin üyelik ekranı 12 Aralık’ta incelemedeydi. 14 Aralık’ta birleşti. 15 Aralık’ta kullanıcı kontrolü tamamlandı. Bunlar üç ayrı aşama. İlk dokuz rapor sprintleri, onuncu rapor uzatma haftasını kapsıyor. Test sonuçlarını sürüm bilgisiyle, kullanım adımlarını da kılavuzda topladık. Böylece ürünü devralan kişi hem nasıl kullanacağını hem de hangi kontrollerden geçtiğini görebiliyor.

## 28. 07    /    TESLİM

Proje sonunda kullanıcı ve rol yönetimi, görev takibi, zaman planlama, dosya paylaşımı ve raporlama aynı uygulamada çalışıyor. Teslim paketinde kurulum ve mimari belgeleri, API sözleşmesi, kullanıcı kılavuzu, test raporları ve gerçek ekran kayıtları var. Ekibin planlama kararlarından çalışan ürüne kadar izlediği süreci sizlerle paylaştık. Bizi dinlediğiniz için teşekkür ederiz.
