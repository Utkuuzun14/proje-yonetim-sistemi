# SEK TECH • 10 dakikalık prova metni

[Sunum](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Yerel MP4](demo-video.mp4) · [Mert’in metni](mert-raporlama.md)

14 Aralık 2026. Konuşmacı dağılımı öneridir. Her satırdaki süre ekran geçişini de kapsar. Ekip henüz bu akış için süreli prova kaydı sunmadı.

| Slayt | Süre | Önerilen konuşmacı | Söylenecek söz ve gösterilecek işlem |
|---|---|---|---|
| 1 | 00:00–00:25 | Hakan | “Yedi kişilik ekibimizle bir projenin kuruluşundan sonuç raporuna kadar aynı işi takip edeceğiz.” Giriş ekranını göster. |
| 2 | 00:25–01:00 | Hakan | “Bir ekip üyesi bugün hangi işten sorumlu olduğunu, yönetici ise hangi işin geciktiğini görmek istiyor.” Proje listesinden demo senaryosuna geç. |
| 3 | 01:00–02:00 | Mustafa | “Görev formu React üzerinden Express API’ye ulaşır. Sunucu kimliği ve üyeliği kontrol eder. PostgreSQL hem görevi hem durum değişikliklerini saklar.” [Mimari anlatımını](mimari-anlatimi.md) kullan. |
| 4 | 02:00–03:15 | Ümit | “Önce ayrı bir prova projesi açıyorum. Üye ekleme seçeneğini yönetici kullanabiliyor.” Bir üye seç, kaydet, ekip üyesi görünümüyle karşılaştır. |
| 5 | 03:15–05:00 | Ümit | Bir görev oluştur, ata, Kanban’da taşı ve geçmişi aç. “Bu hareketi kimin yaptığını burada görebiliriz.” Takvimde tarihi ve salt okunur Gantt çizelgesini göster. |
| 6 | 05:00–06:00 | Buğra | Küçük bir örnek PDF yükle ve indir. “Dosya bu projeye bağlı. Erişim için sunucu üyeliği kontrol eder.” Mert’e geçerken Etkinlik Sitesi’ni aç. |
| 7 | 06:00–08:00 | Mert | Proje ilerlemesini, kişi dağılımını ve tarih aralığını sırayla göster. [Okuma metni](mert-raporlama.md). |
| 8 | 08:00–09:00 | Utku | “14 Aralık sürümünde 289 sunucu, 108 istemci ve 25 Chromium testi geçti. Yedi planlı test sayıya dahil değil. Manuel Firefox D2 ayrı izleniyor.” [CI kaydı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819583). |
| 9 | 09:00–09:30 | Buğra | “Giriş denemelerine sınır koyduk. Ekip geri yüklemeyi denedi. Bağlantı kesilirse aynı akışı yerel videodan sürdürebiliriz.” |
| 10 | 09:30–10:00 | Hakan | “21 Aralık teslimi için manuel kontrol, prova ve sürüm kararı ayrı kayıtlarla izleniyor.” Son soruyu al. |

## Çevrimdışı yedek

Önceden [MP4 kaydını indir](https://github.com/Utkuuzun14/proje-yonetim-sistemi/raw/921621f8085101d7328e41e0c3865c1a55bf7084/docs/final/demo-video.mp4). PPTX, PDF ve demo-video.mp4 dosyalarını aynı klasöre koy. Wi-Fi kapalıyken videoyu VLC ile açıp 00:25 ve 01:45’e atlayarak dene. Canlı demo kesilirse kronometreyi sürdür, ilgili bölüme atla ve anlatımı devam ettir. Rapor verisini değiştirmemek için görevleri ayrı prova projesinde düzenle.

## Görsellerin kaynağı

[PR #187](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/187) videosunun develop 921621f kopyası, 1440 × 1000. Kayıt anındaki uygulama SHA’sı ayrıca doğrulanmadı. Slayt ve video zamanı eşlemesi şöyledir.

- 1 [Giriş](ekranlar/01.jpg) 00:05
- 2 [Projeler](ekranlar/02.jpg) 02:15
- 4 [Üyelik](ekranlar/04.jpg) 00:25
- 5 [Kanban](ekranlar/05.jpg) 00:55
- 6 [Dosyalar](ekranlar/06.jpg) 01:35
- 7 [Raporlar](ekranlar/07.png) 14 Aralık yerel Chromium, develop 921621f, [#159 veri seti](../../database/demo-veri.sql). Sunumda aynı ekranın JPEG kopyası var.
