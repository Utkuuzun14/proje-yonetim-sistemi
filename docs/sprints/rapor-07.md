# Haftalık Rapor #7 — 16–22 Kasım 2026

**Tarih:** 16–22 Kasım 2026 · **Hazırlayan:** Mert Yanık · **Kilometre taşı:** M3 teslimatı / M4 hazırlığı

**Kayıt kesimi:** 29 Kasım 2026. Bu belge geçmiş haftanın GitHub kanıtlarından hazırlanmıştır; daha önceki PDF taslağının aktarımı değildir. PDF ortamda bulunamadı, özgün dosyayla karşılaştırma bekleniyor.

## Haftanın özeti

Görev/yorum, dosya ve regresyon teslimatları birleşti; v0.5 sürüm PR’ı 22 Kasım’da tamamlandı. #63 gövdesindeki eski 16–22 Kasım raporlama takvimi, [#61 güncel kararı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61#issuecomment-6879993253) ile 23–29 Kasım’a taşınmıştır. Bu raporun numarası korunmuş; sonraki haftanın raporlama API teslimatı bu haftaya yazılmamıştır. Rapor #8, 23–29 Kasım kayıtlarını kapsar. M4 tarihi 29 Kasım, RC 3 Aralık, final teslim 7 Aralık’tır.

## Backend

[PR #131](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/131) görev/yorum API’si ve [PR #132](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/132) dosya API’si 21 Kasım’da birleşti. Görev/geçmiş şeması [PR #133](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/133), dosya metadata/staging [PR #134](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/134) ile teslim edildi. Bu, üretim dağıtımı veya geri yükleme provası kanıtı değildir.

## Frontend

Görev, takvim ve dosya ekranlarının v0.5 ölçümüne dahil olduğu [kapsam raporunda](../test/kapsam-raporu.md) kayıtlıdır. 28 Kasım’da birleşen mobil menü düzeltmesi bu haftanın tamamlanan işi sayılmamıştır.

## Test

22 Kasım v0.5 kapsam kaydı: sunucu 215 geçti / 7 todo, istemci 92 geçti, E2E 20 geçti; satır kapsamları sırasıyla %97,7 ve %86,6. Bunlar kaynak belgedeki tarihsel sonuçlardır, bu dokümantasyon çalışmasında yeniden koşulmadı. [PR #140](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/140) E2E regresyon seti ve [PR #139](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/139) zamanlama düzeltmesi 22 Kasım Türkiye saatiyle birleşti. Kapsam belgesinin [PR #142](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/142) ile GitHub’a birleşmesi ise 27 Kasım’dır; ölçüm ve yayın tarihi ayrıdır.

## Dokümantasyon

[Final doküman taslağı](../final/final-dokuman-taslagi.md) bu PR’da hazırlandı. Mevcut [kılavuz](../kilavuz.md), [mimari](../backend/teknoloji-notu-ve-mimari.md), [API sözleşmesi](../backend/api-sozlesmesi.md) ve kurulum kaynakları bir araya getirildi. Nihai onay veya PDF teslimi iddia edilmez.

## Bu hafta yapılanlar

| Kişi | Yapılan iş | Kart / PR |
|---|---|---|
| Hakan Koço | #61’de aktarılan 14 Kasım takvim kararı bu haftanın kapsamını Sprint 4/5 tamamlamaya yönlendirdi; yeni haftalık toplantı/tamamlanma beyanı doğrulanmadı. | #61 |
| Abdulkahhar Türkoğlu | 23 Kasım’da birleşen UAT belgeleri bu haftanın teslimatı olarak sayılmadı. | #48, #55 |
| Mert Yanık | Önceki raporlar ve kılavuz develop’ta var; bu rapor ve final taslak şimdi hazırlanıyor, 16–22 Kasım’da yayımlandıkları iddia edilmez. | #63 |
| Ümit Efe Özkaleli | v0.5 ölçümünde gerçek görev/takvim/dosya ekranları bulunuyor. | [Kapsam kaydı](../test/kapsam-raporu.md) |
| Mustafa Şahin | Görev/yorum ve dosya API’leri birleşti. | PR #131, #132 |
| Buğra Durmuş | Şema v2 ve dosya metadata/staging yapılandırması birleşti. | PR #133, #134 |
| Utku Uzun | Regresyon E2E ve test zamanlama düzeltmesi birleşti; tarihsel v0.5 ölçümü kayda geçti. | PR #139, #140 |

## Haftaya yapılacaklar

**Bu geçmiş haftanın sonraki planı: 23–29 Kasım.** Sonraki gerçekleşme Rapor #8’de ayrıca değerlendirilir.

| Kişi | Yapılacak iş | Kart |
|---|---|---|
| Hakan Koço | Üç rapor türü kapsamını ve 29 Kasım özellik dondurma kapısını takip etmek. | #61 |
| Abdulkahhar Türkoğlu | Rapor kabul veri seti ve UAT kanıtlarını hazırlamak. | #62 |
| Mert Yanık | Rapor çıktılarını haftalık raporla karşılaştırmak; final taslağı ve eksik kayıtları tamamlamak. | #63 |
| Ümit Efe Özkaleli | Dashboard/rapor ekranlarının üç rapor türüne entegrasyonu. | #64 |
| Mustafa Şahin | Proje, kişi ve tarih aralığı rapor API’si. | #65 |
| Buğra Durmuş | Rapor sorguları, indeksler ve yedekleme betiği. | #66 |
| Utku Uzun | Rapor doğruluğu ve regresyon testleri. | #67 |

## Riskler ve çıktı karşılaştırması

Haftalık metin raporları GitHub teslimatı/inceleme durumunu anlatır; ürün raporu veritabanındaki görevleri sayar. Bunlardan aynı ilerleme yüzdesi çıkması beklenmez. Canlı ekran/API ile birebir ölçüm yapılmadığından #63’ün çıktı doğrulaması **açıktır**.

| Karşılaştırma | Kod / kabul kaydı | Değerlendirme |
|---|---|---|
| Proje tamamlanması | [R-01/R-02 kabul planı](../urun/62-rapor-kabul-ve-sunum-kurgusu.md): 10 görev, 4 Done → %40; boş proje %0 | Sabit beklenen değer; gerçek proje veya bu haftanın ekip tamamlanma oranı değildir. |
| Kişi bazlı tamamlama | R-03: 5 atanan / 2 Done → %40; gecikenler 2 ve 1 | Canlı çıktı eşleştirmesi bekliyor; personel performans puanı değildir. |
| Tarih aralığı | [Güncel repository](../../server/src/modules/reports/reports.repository.js): iki uç dahil; Done geçişi yaşayan farklı görevler | Aralık içinde Done olup geri alınan görev olay bazlı tamamlanmış sayılır; mevcut Done sayısıyla karıştırılmamalı. Bu kod sonraki hafta birleşmiştir. |
| Haftalık rapor kaynakları | GitHub Issues, birleşen PR ve commit kayıtları | Ürün görev kayıtlarıyla eşleme kimliği/veri dökümü yok; sayısal eşitlik doğrulanamaz. |

**Not / engel:** PDF #7 sağlanmalı; sabit veri setiyle API/ekran çıktısı, çalışma sürümü ve koşu zamanı kaydedilmeli. Günlük/haftalık/aylık ayrı raporlar ve Gantt düzenleme dönem sonrasına bırakılmıştır. Kaynak #61 takvimi, eski raporlardaki 22 Kasım dondurma hedefine göre önceliklidir.
