# Haftalık Rapor #8 — 23–29 Kasım 2026

**Tarih:** 23–29 Kasım 2026 · **Hazırlayan:** Mert Yanık · **Kilometre taşı:** M4 — 29 Kasım özellik dondurma

**Durum:** 29 Kasım kayıtlarıyla hazırlanan taslak. Kullanıcının aktardığı Hakan’ın 29 Kasım duyurusuna göre Rapor #7/#8 teslim hedefi 30 Kasım öğledir; bu duyurunun GitHub bağlantısı sağlanmamıştır. PDF taslakları ortamda yoktur; bu belge onların aktarımı veya karşılaştırılmış sürümü değildir.

## Haftanın özeti

[#61 güncel takvimi](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61#issuecomment-6879993253) raporlamayı 23–29 Kasım’a taşımıştır. #70 gövdesindeki eski RC tarihi yerine M4 **29 Kasım**, RC **3 Aralık**, final **7 Aralık** esas alınır. 30 Kasım–6 Aralık stabilizasyon, regresyon ve prova haftasıdır. Yeni özellik eklemek yerine hata kapatma esastır. Açık raporlama bağımlılıkları nedeniyle tüm Must kapsamın tamamlandığı veya RC çıkışının sağlandığı iddia edilmez. Rapor numarası özgün sırayı korur; eski Sprint 6/7 etiketleri ile kaydırılmış takvim karıştırılmamalıdır.

## Backend

[PR #150](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/150) 29 Kasım’da develop’a birleşti (merge `5cc4f57`, uygulama commit’i `7a1dc16`); #65 kapalıdır. Proje ilerlemesi, kişi kırılımı ve tarih aralıklı özet uygulanmıştır. [API sözleşmesi](../backend/api-sozlesmesi.md) ve [OpenAPI](../../server/src/docs/openapi.yaml) günceldir. PR’ın CI sonucu başarılıdır; [PR #153](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/153) sorgu/indeks/yedekleme işi ve [PR #154](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/154) giriş sınırlayıcı düzeltmesi hâlâ açıktır.

## Frontend

Mobil menü odağı, kontrast ve dosya başlığı düzeltmesi [PR #138](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/138) ile 28 Kasım’da birleşti. Gerçek API rapor ekranları [PR #151](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/151) açıktır: CI başarılı olsa da inceleme gerekiyor; develop teslimatı veya ürün kabulü sayılmaz.

## Test

[PR #147](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/147) Kanban sürükleme ve Dosyalar başlığı E2E zamanlama düzeltmeleri 29 Kasım’da birleşti. [PR #144](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/144) rapor doğruluk testleri ve [PR #145](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/145) Test Raporu v1 iskeleti açık. PR #150 açıklamasında yerel 24/24 rapor testi ve 259 geçen/7 todo beyanı var; bunlar yazarın o sürümdeki yerel sonuçlarıdır, bu rapor hazırlanırken tekrar koşulmadı. [Kapsam raporu](../test/kapsam-raporu.md) 22 Kasım v0.5 ölçümüdür; güncel rapor modülüne otomatik taşınamaz.

## Dokümantasyon

[PR #136](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/136), [#137](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/137) ve [#143](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/143) 23 Kasım’da birleşti: MVP UAT, takvim/dosya kabul akışları ve rapor UAT planı. #62 kapalı olsa da [R-01–R-07 canlı UAT](../urun/62-rapor-kabul-ve-sunum-kurgusu.md) belgede beklemededir; planın birleşmesi canlı kabul değildir. [Doküman v0.9 taslağı](../final/dokuman-v0.9.md) ile [slayt taslağı](../final/sunum-slayt-taslagi.md) bu PR’da hazırlanmıştır. [PR #152](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/152) sunum akışı ayrıca açık; prova yapılmış sayılmaz.

## Bu hafta yapılanlar

| Kişi | Yapılan iş | Kart / PR |
|---|---|---|
| Hakan Koço | #61’deki takvim/kapsam kararı esas alındı; freeze tarihinin gelmesi tüm kabul kapılarının geçtiğini kanıtlamaz. | #61 |
| Abdulkahhar Türkoğlu | Ürün kabul belgeleri ve rapor UAT planı birleşti; rapor canlı UAT sonuçları bekliyor. | PR #136, #137, #143; #62 |
| Mert Yanık | Rapor #7/final taslak PR’a sunuldu; Rapor #8, doküman v0.9 ve slayt taslağı bu PR’da hazırlandı. Önceden PDF’lerin GitHub’a aktarıldığı iddia edilmedi. | #63, #70 |
| Ümit Efe Özkaleli | Arayüz stabilizasyonu birleşti; rapor ekranı ve sunum akışı PR’ları incelemede. | PR #138; açık #151, #152 |
| Mustafa Şahin | Üç rapor türünün API’si ve sözleşmesi birleşti. | #65, PR #150 |
| Buğra Durmuş | Rapor SQL/indeks/yedekleme ve giriş sınırlayıcı düzeltmesi PR’ları hazır fakat birleşmedi. | #66, PR #153, #154 |
| Utku Uzun | Kapsam belgesi ve E2E düzeltmeleri birleşti; rapor doğruluk seti ile Test Raporu v1 PR’ları açık. | PR #142, #147; açık #144, #145 |

## Haftaya yapılacaklar

**Plan dönemi:** 30 Kasım–6 Aralık. Bunlar #61 takvimine göre bekleyen planlardır; gelecek gerçekleşme iddiası değildir.

| Kişi | Yapılacak iş | Kart |
|---|---|---|
| Hakan Koço | Hata triyajı, freeze istisnalarının kararı ve 3 Aralık RC çıkış kanıtları. | #61, #68 |
| Abdulkahhar Türkoğlu | Üç rapor canlı UAT koşusu, uçtan uca kabul ve demo senaryosu onayı. | #62, #69 |
| Mert Yanık | PDF #7/#8 karşılaştırması; doküman v0.9 gözden geçirmesi; slaytlara onaylı RC kanıtları ve prova notları eklemek. | #63, #70 |
| Ümit Efe Özkaleli | Açık rapor ekranı bağımlılığının incelemesi; responsive/erişilebilirlik stabilizasyonu ve sunum provası. | #64, #71, #78 |
| Mustafa Şahin | Backend güvenlik/hata kapatma ve API v1 tutarlılığı; yeni kapsam eklemeden RC hazırlığı. | #72 |
| Buğra Durmuş | Yedekleme ve gerçek geri yükleme provası; dağıtım/işletim kanıtı. | #66, #73 |
| Utku Uzun | Rapor doğruluk setini güncel sürümde doğrulamak; tam regresyon ve Test Raporu v1. | #67, #74 |

## Riskler

- Açık PR #151/#153 ve canlı UAT eksikliği: raporlama zinciri uçtan uca kabul edilmiş değildir.
- Test Raporu v1, üretim dağıtımı, yedekten geri dönüş ve RC onayı doğrulanmadan final hazır denemez.
- PDF taslakları sağlanmalı. Rapor #7’deki canlı çıktı karşılaştırması açık; görev tabanlı metrikler GitHub kart kapanış yüzdesine eşitlenemez.
- 30 Kasım öğlen teslim hedefi kullanıcıdan gelen duyurudur; bu rapor hazırlanırken teslim veya hoca onayı gerçekleşmiş sayılmamıştır.

**Not / engel:** Günlük/haftalık/aylık ayrı raporlar ve Gantt düzenleme dönem sonrasındadır. Sayısal proje ilerleme oranı canlı veriyle ölçülmediğinden verilmemiştir. Kaynaklar: #61/#63/#70, tarihli PR birleşmeleri ve develop geçmişi; açık PR durumları 29 Kasım kontrolünü yansıtır.
