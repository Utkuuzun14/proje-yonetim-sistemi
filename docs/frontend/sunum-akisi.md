# Gerçek ürün sunum ekran akışı — #78 hazırlığı

**Güncelleme:** 6 Aralık 2026. Bu belge prova planıdır; yapılmış prova veya ürün sahibi kabulü değildir. Ortak 10 dakikalık sunumun görev dağılımı `docs/urun/62-rapor-kabul-ve-sunum-kurgusu.md` içindedir. Ümit/Mustafa operasyonel bölümü 02:30–06:30 arasında yürütür.

## Hazırlık

- Yönetici ve proje üyesi test hesaplarını ayrı tarayıcı oturumlarında sunumdan önce aç; sunum sırasında yeniden giriş yapma. #146/#154 nedeniyle ortak okul IP’sinden eşzamanlı girişlerde 429 riski sürüyor. Kişisel hesap/parola/token görüntüleme.
- Demo için ayrılmış projede görevler, üyelikler ve örnek dosya hazır olsun; gerçek ekip verisini değiştirme.
- Kullanılacak RC sürümünü/commit'ini kaydet. #129 develop'a birleşti; #138 arayüz düzeltmeleri de develop’a birleşti. Rapor API’si #150 ve rapor ekranları #151 develop’a birleşti. Sunumdan önce iki bileşenin de gösterim ortamında çalıştığını doğrula.
- Gerçek giriş `/giris`, çalışma alanı `/uygulama/projeler`. `/onizleme` örnek veridir; gerçek ürün kabulü için kullanılmaz.
- API/veritabanı erişimini, hesap yetkisini ve dosya indirmeyi kontrol et. Kurulum bilgisi README'dedir. Var olan veritabanında `init.sql` çalıştırma.

## Dört dakikalık operasyonel akış (bölüm içi süre)

| Süre | Ekran ve eylem | Görünen kanıt |
| --- | --- | --- |
| 00:00–00:30 | Yönetici oturumunda Projeler → demo proje | Gerçek proje adı ve çalışma alanı |
| 00:30–01:20 | Görevler ve Kanban → Yeni görev; başlık, tür, öncelik, atanan kişi ve tarih seç | Kaydedilmiş görev, liste ve Kanban kartı |
| 01:20–02:10 | Üye oturumunda kendi görevinin durumunu Devam ediyor yap; yenile | Kalıcı durum ve görev ayrıntısında geçmiş kaydı |
| 02:10–02:40 | Göreve yorum ekle; ayrıntıyı kapat | Kaydedilen yorum, klavyeyle odak dönüşü |
| 02:40–03:15 | Takvim ve Gantt → görevin tarihindeki ay → Gantt | Tarih yerleşimi; tek tarihi olan görev aynı günde |
| 03:15–04:00 | Dosyalar → küçük dosyayı göreve bağlayarak yükle → yenile → indir | Kalıcı dosya, görev filtresi ve indirme |

Klavyede/dokunmatik kullanımda kartın “… durumu” seçimi kullanılabilir. Gantt salt okunurdur. Dosya sınırı 10 MB; izin verilen türleri ekran gösterir.

## Rapor bölümüne geçiş

Raporlar menüsünden “Etkinlik Sitesi” projesini aç ve ekranı Abdulkahhar/Buğra’ya devret. Demo verisi betiği 30 Kasım’da develop’a birleşti ([PR #159](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/159)). 30 Kasım’daki yerel Docker kontrolünde bu projede 10 görev, 4 tamamlanan, %40 ilerleme ve 3 geciken doğrulandı. Sunum öncesinde seçilen ortamda sayıları tekrar kontrol et. Kişi raporunda Utku ve Buğra beşer görevle gösterilir; Ümit projeye üye değildir ve yetki kontrolünde 404 beklenir. Operasyonel demoyu ayrı projede yap; rapor veri setini canlı görev ekleme/durum değişimiyle bozma. Sonra kişi tablosu ve iki ucu dahil tarih aralığı sorgusu açılır. Görev sayıları performans puanı değildir. Tarih aralığında tamamlanan sayısı geçmiş kaydından gelir; güncel Done sayısıyla aynı olmak zorunda değildir.

Günlük/haftalık/aylık trend, CSV/PDF dışa aktarım ve milestone bu kapsamda değildir. API yanıtı gelmezse örnek veriyi gerçek sonuç olarak sunma; hatayı gösterip hazır kanıt ekranına geç.

Demo betiği `database/demo-veri.sql`, aynı adlı “Etkinlik Sitesi” projesini ve bağlı kayıtlarını silip yeniden kurar. Yalnız ayrılmış demo ortamında, aynı adlı gerçek proje olmadığını doğrulayarak çalıştırılmalı. ### 7 Aralık sunum sabahı

1. Yerel Docker prova ortamında etkinlik projesinin yalnız demo verisi içerdiğini doğrula. Ardından repo kökünde PowerShell ile betiği o gün bir kez çalıştır.

   ```powershell
   Get-Content -Raw -Encoding utf8 database/demo-veri.sql | docker compose exec -T db psql -U admin -d sektech -v ON_ERROR_STOP=1
   ```

2. Raporlar menüsünden “Etkinlik Sitesi”ni yeniden aç. Toplam 10 görev, 4 tamamlanan, %40 ilerleme ve 3 geciken göründüğünü kontrol et. Görev tarihleri çalıştırma gününe göre yazıldığı için eski veriyle geciken sayısı artabilir.
3. Sunum için takvim ve Gantt’ta Aralık 2026’yı seç. Yorum ve durum geçmişi örneğini operasyonel proje “SEK TECH Proje Yönetim Platformu” içindeki “Görev Durum Geçmişi ve Transaction Güvencesi” görevinden aç.

## Ekran görüntüsü teslim listesi

Görüntüler 3 Aralık 2026’da yerel Docker prova ortamında güncel develop sürümünden (commit `8f431dc`) alındı. Görev ayrıntısı, takvim ve Gantt görüntüleri 6 Aralık’ta güncellendi. İlk çekim sırasında RC etiketi yayımlanmamıştı. Masaüstü 1440 px, mobil 390 px genişlikte çekildi. Proje, görev ve rapor verileri demo ortamına aittir.

| Ekran | Görsel | Oturum |
| --- | --- | --- |
| Giriş ve boş form doğrulaması | [Masaüstü](ekran-goruntuleri/prova-2026-12-03/01-giris-desktop.png) · [Mobil](ekran-goruntuleri/prova-2026-12-03/01-giris-mobile.png) | Oturum açılmadı |
| Proje listesi | [Masaüstü](ekran-goruntuleri/prova-2026-12-03/02-projeler-desktop.png) | Yönetici |
| Kanban ve durum seçimi | [Masaüstü](ekran-goruntuleri/prova-2026-12-03/03-kanban-desktop.png) · [Mobil](ekran-goruntuleri/prova-2026-12-03/03-kanban-mobile.png) | Masaüstünde yönetici, mobilde ekip üyesi |
| Görev ayrıntısı, yorumlar ve durum geçmişi | [Masaüstü](ekran-goruntuleri/prova-2026-12-06/04-gorev-gecmisi.png) | Yönetici |
| Aralık 2026 görev takvimi | [Masaüstü](ekran-goruntuleri/prova-2026-12-06/05-takvim.png) | Yönetici |
| Aralık 2026 Gantt zaman çizelgesi | [Masaüstü](ekran-goruntuleri/prova-2026-12-06/06-gantt.png) | Yönetici |
| Proje dosyaları ve prova PDF’i | [Masaüstü](ekran-goruntuleri/prova-2026-12-03/07-dosyalar.png) | Yönetici |
| Proje ilerlemesi, kişi tablosu ve tarih sonucu | [Masaüstü](ekran-goruntuleri/prova-2026-12-03/08-raporlar-desktop.png) · [Mobil](ekran-goruntuleri/prova-2026-12-03/08-raporlar-mobile.png) | Masaüstünde yönetici, mobilde ekip üyesi |

## Prova ve manuel kabul kaydı

İki tam prova ekipçe yapılacak; sonuçlar tek yerde tutulacak. Ortak kayıt: [manuel kontrol listesi §D — R-M-04](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/docs/74-test-raporu-v1/docs/test/manuel-kontrol-listesi.md) ve [Test Raporu §4.1](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/docs/74-test-raporu-v1/docs/test/test-raporu.md). Belgeler henüz ilgili çalışma dalındadır; develop’a birleşince bağlantılar güncellenebilir. Her iki koşunun tarih/RC commit, süre, sorumlu ve hata kartları ortak kayda yazılmalı; burada ayrı bir sonuç tablosu tutulmaz. 30 Kasım’da yerel Docker ortamında yönetici ve ekip üyesi hesaplarıyla tarayıcı turu kaydedildi (3 dakika 16 saniye). Ekip provaları ayrıca ortak kayda işlenir.

Manuel kontrol: mobil menü açılış odağı/Escape, modal Tab/Shift+Tab sınırı ve odak dönüşü, yatay tablo kaydırma, boş/yükleniyor/hata durumları, yetkisiz proje adresi, dosyanın yenilemeden sonra indirilmesi. #71 stabilizasyon ve #78 final teslimi, bu kontroller ve ekip kabulü tamamlanmadan Done sayılmaz.
