# SEK TECH V2 • Teslim kontrolü

**Kapsam** • 15 ana slayt, 11 teknik ek. 16:9. PowerPoint ve doğrudan bu dosyadan LibreOffice Impress ile dışa aktarılan [PDF](final-sunum.pdf). [26 sayfanın önizlemesi](sunum-onizleme.jpg).

| Alan | Uygulanan kontrol ve sonuç |
|---|---|
| Tasarım | Koyu lacivert zemin, beyaz ana metin, camgöbeği bağlantı, yeşil başarı ve amber bekleyen iş. PowerPoint’te Arial, Linux çıktısında metrik uyumlu Liberation Sans. Görsel kontrolde saptanan küçük grafik değerleri 17 puntoya çıkarıldı. |
| Anlatım | Ürün ihtiyacı, iş bölümü, takvim sapması, üyelik kararı, demo ve kabul tek akışta. Yedi kişi için önerilen süreler 600 saniye. Soru-cevap ekleri süre dışında. |
| Teknik doğruluk | API ve veri modeli kaynak kodla karşılaştırıldı. 14 Aralık entegre CI sonuçları ile bekleyen manuel kontrol ayrıldı. |
| Akademik kapsam | Başlangıç planı ve gerçekleşen teslim tarihleri ayrı. Karar 16’dan kart, PR, inceleme ve CI’a geçiş gösteriliyor. Gereksinim eşlemesi seçili örneklerle sınırlı. |
| Okunabilirlik | Tüm sayfalar 1920 × 1080 PNG olarak üretildi ve önizlemede tek tek incelendi. Metin kutuları daraltıldı, sınırlar ve içerik tekrar kontrol edildi. Arayüzlerdeki küçük ayrıntıları canlı demoda büyütün. |
| Yapısal kontrol | 26 sayfa, her sayfada düzenlenebilir metin, iki yerel Office grafiği. Diyagramlar ayrı düzenlenebilir şekillerden oluşur. PDF’de metin kaybı veya sayfa dışı blok saptanmadı. |
| Bağlantılar | 25 benzersiz çevrimiçi hedefi GitHub API veya sabit Git ağacında doğruladık. QR kodunu PDF render’ından okuyarak herkese açık depo adresini doğruladık. 15. sayfada yerel MP4 ve ek dizini var. |
| Video | [#187](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/187) H.264, 1440 × 1000, 145,12 sn. FFmpeg tüm akışı hatasız çözdü. PPTX ve PDF içindeki yerel hedef demo-video.mp4. ZIP tamamen çıkarılmalı. |

## Gerçek ekranların kaynağı

14 Aralık 2026 UTC • [develop 921621f8085101d7328e41e0c3865c1a55bf7084](https://github.com/Utkuuzun14/proje-yonetim-sistemi/commit/921621f8085101d7328e41e0c3865c1a55bf7084). İzole PostgreSQL 15, init, 002–004, seed ve [#159 betiği](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/921621f8085101d7328e41e0c3865c1a55bf7084/database/demo-veri.sql). Chromium görünümü 1360 × 920, piksel oranı 2. Tam sayfa görüntüler 2720 piksel genişliğinde. Başlık ve hesap alanlarını dışarıda bırakan on kırpımda uygulama içeriği korunmuştur. Yükleme denemesinde önceki gerçek sunum PDF’si kullanıldı. Dosya satırı yerel saatte 15 Aralık gösterir.

| Sayfa | Kaynak görüntüler |
|---|---|
| 1 ve 9 | [Kanban](v2/pano.png) |
| 3 | [Görev ve yorumlar](v2/gorev.png) |
| 8 | [Üyeler](v2/ekip.png) ve [Üye ekle](v2/uye.png) |
| 9 | [Takvim](v2/takvim.png) ve [Gantt](v2/zaman.png) |
| 10 | [Kişi tablosu](v2/kisi.png) ve [Dosya](v2/dosya.png) |
| 15 ve 23 | [İlerleme](v2/oran.png) ve [Tarih](v2/tarih.png) |

## Ölçüm ve karar kayıtları

- [CI 49336819583](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819583) • 289 Jest + 108 Vitest + 25 Chromium = 422. Yedi todo hariç. Sunucu komut %97,17, dal %89,55, fonksiyon %100, satır %98,1. [Staging](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819791).
- [#186](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/186) ve [#181](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/181) açık. [#75](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/75) sürüm kararı, [#76](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/76) prova ve [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77) nihai teslim ayrı izlenir.
- [Yol haritası](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/921621f8085101d7328e41e0c3865c1a55bf7084/docs/yol-haritasi.pdf) dokuz sprint içerir. Rapor 1–9’a [ek hafta](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/189) eklenince toplam on rapor olur. [Karar 16](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/168#issuecomment-7553547708) ve [üyelik PR’ı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/185) için GitHub kayıtları düzenlenebilir tabloya aktarıldı.
- Fiziksel salon, Windows PowerPoint bağlantı güvenliği ve gerçek konuşma süreleri bu ortamda sınanmadı. [Prova listesi](prova-kontrol-listesi.md) bu kontrolleri içerir. Ekip sırası öneridir.
