# Mert Yanık • 05:10–07:10 • Slayt 10

**Ön hazırlık** • Etkinlik Sitesi → Raporlar sekmesini hazır tut. Demo sırasında görevleri başka projede değiştirin. Aşağıdaki tarihler 14 Aralık’ta kurulan veri setine aittir. Yeniden kurulumda son günü kurulum tarihi, ilk günü altı gün öncesi olarak seç. Sonucu sunumdan önce doğrula.

### 05:10–05:40 • İlerleme çubuğunu göster

“Buğra dosyayı projeye ekledi. Şimdi aynı projeye bir de işi takip eden kişinin gözünden bakalım. Etkinlik Sitesi’nde on görev var. Dördünü bitirmişiz. Üçü devam ediyor, üçü de henüz başlamamış. Yüzde kırkı buradan buluyoruz. Her görev eşit ağırlıkta. Daha büyük bir işin ne kadar emek gerektirdiğini bu yüzde tek başına söylemiyor.”

### 05:40–06:10 • Kişi tablosuna kaydır

“Şu iki satıra dikkat edin. Utku’ya da Buğra’ya da beşer görev atanmış. İkisi de iki görev bitirmiş. Ama gecikme sütununda Utku’da iki, Buğra’da bir iş var. Bir ekip görüşmesinde önce bu üç işi açıp nerede takıldığımızı sorardım. Tarihi geçmiş olsa bile bitmiş bir görev bu sayıya girmiyor.”

### 06:10–06:45 • İki tarihi seç ve Raporu getir’e bas

“Şimdi son yedi günü seçiyorum. İki sınır günü de dahil. Bu aralıkta üç görev açılmış, üç görev tamamlanmış. Peki az önce neden dört görmüştük? Görevlerden biri bu haftadan önce bitmişti. Yukarıda projenin şu anki durumunu, burada ise seçtiğimiz günlerde olanları görüyoruz. Hatta bu hafta tamamladığımız bir işi daha önce açmış olabiliriz.”

### 06:45–07:10 • Haftalık rapora bağla

“Biz haftalık ekip raporunda kimin ne teslim ettiğini, hangi kararın alındığını ve sonraki hafta neye ihtiyaç olduğunu GitHub kayıtlarıyla izledik. Örneğin bir özelliğin incelemeden geçmesiyle kullanıcının onu denemesi ayrı işler. Buradaki yüzde kırk yalnızca örnek projeye ait. Şimdi Utku, uygulamayı nasıl sınadığımızı anlatacak.”

## Soru gelirse

1. **Görev sayısı neden on?** #159 betiği, beklenen sonucu elle de hesaplayabileceğimiz sabit bir proje kuruyor.
2. **Yüzde nereden geliyor?** Dört tamamlanan görevi toplam on göreve bölüp yüzle çarpıyoruz.
3. **Boş proje hata verir mi?** Kontrol ettiğimiz boş proje sıfır görev ve %0 döndürdü.
4. **Bugün bitmesi gereken iş gecikmiş mi?** Hayır. Bitiş günü bugünden önce olmalı ve görev hâlâ açık olmalı.
5. **Kişi yüzdeleri performans puanı mı?** Hayır. İşin zorluğunu, eforu ve bağımlılıkları ölçmüyor.
6. **Atanmayan görev ne olur?** Proje toplamında kalır, kişi satırları dışında ayrıca sayılır.
7. **Bir gün seçilebilir mi?** Evet. 8 Aralık kontrolünde bir açılış ve bir tamamlanma gördük.
8. **Tarihler ters girilirse?** API HTTP 400 ile isteği reddetti.
9. **Aynı görev iki kez kapanırsa?** Aralık içindeki farklı görev kimlikleri sayılır. Bir görev bir kez sayılır.
10. **Kapanmış GitHub kartları yüzdeye dahil mi?** Hayır. GitHub kayıtları yazılımı geliştiren ekibe, demo verisi uygulama içindeki projeye ait.
11. **Sonuçları nasıl doğruladınız?** Betikteki tarihleri elle hesaplayıp dört rapor dönemi için API yanıtlarıyla karşılaştırdık. 7–12 Aralık örneğinde üç açılış ve iki bitiş vardı.
12. **Veriler neden farklı bir günde değişir?** Betik tarihleri veritabanının o gününe göre hesaplar. Aynı veriyi korumak için prova projesini ayrı tutuyoruz.

[Karşılaştırma](rapor-dogrulama.md) · [Yanıtlar](rapor-api-14-aralik.json) · [Çevrimdışı tarih ekranı](v2/tarih.png)
