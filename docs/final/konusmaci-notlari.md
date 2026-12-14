# SEK TECH • 10 dakikalık prova akışı

Konuşmacı dağılımı öneridir. İlk prova hedefi 16 Aralık 2026. Yedekler 16–26 soru-cevap içindir. [Teknik sorular](sunum-soru-cevap.md) · [Prova listesi](prova-kontrol-listesi.md)

## 1. Hakan • 00:00–00:15 (15 sn)

Bir etkinlik sitesini yayına hazırladığımızı düşünün. Kimin hangi işi üstlendiğini ve teslimi neyin geciktirdiğini aynı projede nasıl takip ettiğimizi göstereceğiz.

**Uygulama ve vurgu** — Kanban ekranını işaretle.

**Geçiş** — İhtiyacı Abdulkahhar anlatacak.

## 2. Abdulkahhar • 00:15–00:35 (20 sn)

Bir iş mesajda, son dosya başka bir klasörde kalınca ekibin hangi bilgiye güveneceği belirsizleşiyor. Bu yüzden sorumluyu, kararı ve teslim tarihini aynı göreve bağladık.

**Uygulama ve vurgu** — Görev ve yorum satırlarını eşleştir.

**Geçiş** — Bunu beş modül üzerinden izleyelim.

## 3. Abdulkahhar • 00:35–00:55 (20 sn)

Küçük bir yazılım ekibinde yönetici üyeyi seçiyor, işi atıyor. Üye tarihini görüyor, dosyasını paylaşıyor. Yönetici aynı veriden ilerlemeyi okuyor.

**Uygulama ve vurgu** — Akışı soldan sağa izle.

**Geçiş** — Hakan, bu akışı kimler geliştirdi?

## 4. Hakan • 00:55–01:15 (20 sn)

Ürün sahibi kabul koşullarını belirledi. Arayüz, API ve veri tarafını üç arkadaşımız üstlendi. Test ve raporlama sorumlularımız da sonuçları kontrol etti ve kaydetti.

**Uygulama ve vurgu** — İsimleri tek tek okuma. Sorumluluk ayrımını göster.

**Geçiş** — Takvimdeki en büyük değişiklik MVP aşamasındaydı.

## 5. Hakan • 01:15–01:50 (35 sn)

İlk planda MVP için 8 Kasım’ı hedeflemiştik. v0.5 birleşmesi 22 Kasım’da, canlı kabul bir gün sonra gerçekleşti. Özellikleri 29 Kasım’da dondurduk. Sürüm adayı 9 Aralık’ta çıktı. Ek haftada üyelik akışını tamamladık. 21 Aralık final hedefimiz.

**Uygulama ve vurgu** — Plan ile fiilî tarihleri karşılaştır. Prova yapılmış gibi konuşma.

**Geçiş** — Bir değişikliğin nasıl ilerlediğini göstereyim.

## 6. Hakan • 01:50–02:20 (30 sn)

Üyelik ekranını eklemek için önce istisna kararı aldık. Ümit kartı üstlendi. Utku değişikliği inceledi. Testler ve staging kontrolünden sonra ekip kodu birleştirdi. Haftalık raporda bu adımları izledik. Kullanıcı kontrolünü ise ayrı takip ediyoruz.

**Uygulama ve vurgu** — #179 ve #185 kaydına işaret et.

**Geçiş** — Mustafa, bu işlem sistemde nasıl ilerliyor?

## 7. Mustafa • 02:20–03:00 (40 sn)

Kullanıcı üye ekle dediğinde React bir istek gönderiyor. Express önce oturumu ve yetkiyi denetliyor. İzin varsa üyelik ilişkisini PostgreSQL’e yazıyoruz. Bu ayrım sayesinde arayüz değişse bile yetki kuralları sunucuda kalıyor. OpenAPI, iki tarafın hangi veriyi beklediğini tanımlıyor.

**Uygulama ve vurgu** — İstek, kontrol ve kayıt yönünü izle.

**Geçiş** — Ümit aynı işlemi uygulamada gösterecek.

## 8. Ümit • 03:00–03:50 (50 sn)

Yönetici olarak giriş yaptım. Yeni proje için ad ve tarih giriyorum. Projeyi açıp Üye ekle ile ekipten birini seçiyorum. Listede artık adı var. Çıkar işlemi de burada. Üyenin görebildiği projeler erişimine bağlı.

**Uygulama ve vurgu** — Ayrı prova projesi oluştur. İki üyeden yalnızca görevsiz deneme üyesini çıkar. Etkinlik Sitesi verisini değiştirme.

**Geçiş** — Şimdi bir görev atayalım.

## 9. Ümit • 03:50–04:45 (55 sn)

Göreve bir sorumlu ve bitiş tarihi veriyorum. Kartı devam eden işlere taşıyorum. Bir yorum ekleyip işi tamamladığımda değişikliği geçmişte görebiliyoruz. Aynı tarihler takvimde ve Gantt’ta görünüyor. Tarih değişikliğini görev formundan yapıyoruz.

**Uygulama ve vurgu** — Önceden hazırlanmış prova görevini taşı. Geçmişi ve Gantt’ı göster.

**Geçiş** — Buğra, dosyayı nasıl paylaşıyoruz?

## 10. Buğra / Mert • 04:45–07:10 (145 sn)

Buğra: Küçük bir PDF seçip projeye yüklüyorum. Listede dosyanın adını ve indirme seçeneğini görüyoruz. Sunucu erişimi tekrar denetliyor. Mert, şimdi bu projenin ilerlemesine bakalım.

**Uygulama ve vurgu** — 04:45–05:10 Buğra dosyayı gösterir. 05:10–07:10 Mert ayrı metni uygular. Etkinlik Sitesi raporunu aç.

[Mert’in iki dakikalık metni](mert-raporlama.md)

**Geçiş** — Utku, bu sonuçları nasıl sınadık?

## 11. Utku • 07:10–08:00 (50 sn)

14 Aralık’ta develop dalındaki aynı sürümü üç düzeyde sınadık. Sunucuda 289, istemcide 108, Chromium’da 25 test geçti. Yedi planlı test sayıya dahil değil. Sunucuda satır kapsamı yüzde 98,1. Firefox’ta üyelik adımının manuel tekrarı ayrıca bekleniyor.

**Uygulama ve vurgu** — Toplam ile kapsamın farklı ölçüler olduğunu vurgula.

**Geçiş** — Buğra, dağıtım tarafını da anlatalım.

## 12. Buğra • 08:00–08:45 (45 sn)

Parolaları bcrypt ile özetliyoruz. Sunucu girdileri kontrol ediyor, giriş denemelerini sınırlıyor. Dosyaya erişimde üyeliğe tekrar bakıyor. Ortamları Compose ile kuruyoruz. Ekip geri yüklemeyi de denedi. Bağlantı kesilirse yerel kaydımız hazır.

**Uygulama ve vurgu** — MP4 dosyasını arka planda hazır tut.

**Geçiş** — Hakan risk kararlarını özetleyecek.

## 13. Hakan • 08:45–09:20 (35 sn)

Özellik dondurulduktan sonra üyelik akışında bir eksik gördük. Karar 16 ile kapsamı üye ekleme ve çıkarmayla sınırladık. Yönlendirme paketini de güncelledik. Otomatik testler geçti. Manuel deneme ve sürüm onayını ayrıca izliyoruz.

**Uygulama ve vurgu** — Riskten karara doğru tek satırı oku.

**Geçiş** — Teslim dosyalarını Mert toparlasın.

## 14. Mert • 09:20–09:45 (25 sn)

Ürünle birlikte kurulum, API, mimari ve kullanım belgelerini derledik. On haftalık rapor ve karar kayıtlarıyla değişikliklerin izini sürebiliyoruz. Son test kaydı ve demo videosu da pakette. Nihai sürüm kararı açık.

**Uygulama ve vurgu** — Teslim dizinini hazır tut.

**Geçiş** — Son sözü Hakan’a bırakıyorum.

## 15. Hakan • 09:45–10:00 (15 sn)

Bir görevin kime verildiğini, ne zaman tamamlandığını ve sonucun nasıl doğrulandığını birlikte gördük. Dilerseniz uygulamada bir adımı tekrar açabiliriz. Sorularınızı alalım.

**Uygulama ve vurgu** — Kronometreyi durdur. Sorular için ek slaytlara geç.
