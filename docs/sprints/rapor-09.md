# Haftalık Rapor #9 — Sprint 8

**Tarih:** 30 Kasım–6 Aralık 2026 · **Raporlama sorumlusu:** Mert Yanık · **Kilometre taşı:** M6  
**Hafta:** H9 · **Durum tarihi:** 6 Aralık 2026 · **Final teslim ve sunum:** 7 Aralık 2026

## Bu hafta yapılanlar

| Kişi | Yapılan iş | Kart / PR |
|---|---|---|
| Hakan Koço | Sunumda hazır üyelikli proje kullanımı ve örnek önizleme konusunda karar kartı açıldı. Karar kartı açık. | [#168](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/168) |
| Abdulkahhar Türkoğlu | Canlı rapor kontrolleri 7/7 geçti. 10 dakikalık demo akışı ve jüri soru-cevap rehberi incelemede. | [#62](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/62), [PR #172](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172) |
| Mert Yanık | Rapor #7 ve #8 develop’a alındı. Sunum ve teslim paketi için taslak hazır; nihai #77 teslimi açık. | [PR #155](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/155), [PR #156](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/156), [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77) |
| Ümit Efe Özkaleli | 3 Aralık yerel ortamından 11 gerçek arayüz görüntüsü ve ekran geçişleri incelemeye açıldı. | [#78](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/78), [PR #167](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/167) |
| Mustafa Şahin | Backend stabilizasyonu ve API v1 dokümantasyonu birleşti. Staging geri yükleme provası CI’da 33 sn sürdü. Docker’sız yedek demo ve mimari anlatım PR’ları açık. | [PR #161](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/161), [PR #162](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/162), [PR #173](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/173), [PR #174](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/174) |
| Buğra Durmuş | Yedek demo, video ve README teslim kartı açık. Yedek demoya ait teknik doğrulama Mustafa’nın PR’ında kayıtlı; video bağlantısı doğrulanmadı. | [#80](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/80), [PR #173](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/173) |
| Utku Uzun | Regresyon, rapor kabul incelemesi ve giriş koruması düzeltmesi kayda alındı. Düzeltme, kendi dalında teknik incelemeyi ve CI’ı geçti; develop’a henüz alınmadı. | [PR #160](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/160), [PR #166](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/166), [PR #172](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172) |

### Test ve demo kanıtları

- **`c9644b1` üzerinde:** 7/7 canlı rapor kontrolü; 263 sunucu, 104 istemci ve 24 uçtan uca test geçti. Bu sonuçlar final sunum sürümünün testi ya da nihai ürün kabulü değildir. [PR #172](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172)
- **3 Aralık yerel çekimi:** “Etkinlik Sitesi” örneğinde 10 görev, 4 tamamlanan ve %40 ilerleme. Geciken görev sayısı tarihe bağlıdır. [Gerçek ekran seti](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/ba4b8c3ad7ea2b5d5396cf0302aedf986dde4420/docs/frontend/sunum-akisi.md)
- **Staging:** Yedekten geri yükleme süresi CI provasına aittir; herkese açık üretim yayını doğrulanmadı. [PR #162](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/162)
- **Son kontrol:** İncelenen develop ucu `670018c`. `v1.0-rc1` etiketi, Firefox kontrolü, iki ekip provası, son ürün kabulü ve güncel burndown sayıları doğrulanmadı. [PR #145](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/145), [PR #166](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/166), [PR #172](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172)

## Haftaya yapılacaklar

| Kişi | Yapılacak iş | Kart |
|---|---|---|
| Hakan Koço | Sunum akışını ve hazır üyelik kullanımını netleştir; M6 teslim kapsamını teyit et. | [#168](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/168) |
| Abdulkahhar Türkoğlu | Ekip provalarını kaydet; demo senaryosu ve nihai kabul kaydını tamamla. | [#76](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/76), [PR #172](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172) |
| Mert Yanık | Final rapor, slayt ve haftalık eklerin onaylı sürümünü birleştir; #5/#6 düzeltmesini açık kayda göre ayır. | [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77), [PR #157](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/157) |
| Ümit Efe Özkaleli | Sunum ekran akışını, güncel demo ayını ve görselleri teyit et. | [#78](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/78) |
| Mustafa Şahin | Mimari anlatımı prova et; birleşirse giriş düzeltmesini demo sürümünde yeniden doğrula. | [#79](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/79), [PR #166](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/166), [PR #174](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/174) |
| Buğra Durmuş | Yedek demo, README ve video bağlantısını teslim paketine eklemeden önce doğrula. | [#80](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/80) |
| Utku Uzun | Sunum sürümünde son hızlı kontrolü yap; Firefox, Test Raporu v1 ve varsa RC etiketini kaydet. | [#81](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/81), [PR #145](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/145) |

**Karar / risk:** Gantt salt okunur; periyodik raporlar ve CSV/PDF dışa aktarımı kapsam dışı. Üye ekleme arayüzü canlı demoda gösterilmez; mevcut üyelikli örnek kullanılır. Açık PR’lar tamamlanmış teslim sayılmaz. [Kapsam kararı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61#issuecomment-7278598022)
