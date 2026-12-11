# Haftalık Rapor #9 — Sprint 8 (30 Kasım–6 Aralık 2026)

**Hazırlayan:** Mert Yanık · **Kilometre taşı:** M6 / 7 Aralık final · **Kayıt kesimi:** 6 Aralık 2026.

**Sprint hedefi:** Final dokümanların, slaytların, iki provanın ve teslim paketinin tamamlanması. Bu rapor 6 Aralık'ta erişilen GitHub PR durumlarına dayalı ara kapanış kaydıdır; 7 Aralık final kabulü henüz yapılmış sayılmaz. [#75](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/75) · [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77).

## Haftanın özeti
Rapor #7 [#155](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/155), Rapor #8 [#156](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/156) ile develop'a birleşti. Backend stabilizasyonu [#161](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/161), staging/geri yükleme [#162](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/162), Docker'sız yedek demo [#163](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/163), kritik giriş sınırlayıcı düzeltmesi [#166](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/166) birleşmiştir. Final UAT, mimari anlatım, Test Raporu v1 ve geçmiş rapor düzeltmeleri PR incelemesindedir.

## Backend
PR #161: güvenlik/stabilizasyon/API sözleşmesi v1; PR #166: eşzamanlı giriş sınırlama ve IP tavanı kontrolü. İkisi birleşti. PR metinlerindeki yerel test sayıları nihai RC ortamı için yeni test koşumu sayılmaz.

## Frontend
[PR #151](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/151) üç gerçek rapor ekranını, [PR #152](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/152) demo/sunum akışı dokümanını develop'a birleştirdi. [#71](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/71) responsive/erişilebilirlik ve [#78](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/78) son ekran görüntüleri ayrı teyit gerektirir.

## Test
**6 Aralık RC CI:** [417/417 otomatik test başarılı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793503): **289 sunucu, 104 istemci, 24 E2E**; **satır kapsamı %98,1** (dal %89,6, fonksiyon %100). RC anında **açık kritik/yüksek hata 0**; #171 düşük öncelikli. 2 Aralık p95 ≤ 8 ms ve staging/geri yükleme provası kanıtları raporlandı. Bu değerler 6 Aralık RC'ye özgüdür; daha sonra birleşen kodlar için yeniden ölçüm iddiası değildir. [PR #145](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/145) Test Raporu v1 ve [PR #172](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172) UAT inceleme durumu ayrıca izlenir.

## Dokümantasyon ve kararlar
Rapor #7/#8 birleşti; eski raporların tarihsel düzeltmesi [PR #157](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/157) hâlâ açık. Hakan'ın **Karar 15 özellik dondurma** duyurusu [#61](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61) kaynak alınmalıdır. [Final teslim paketi](../final/teslim-paketi-2026.md) ve [final sunum içeriği](../final/final-sunum.md) bu PR'da hazırlanmıştır.

## Bu hafta yapılanlar
| Kişi | Doğrulanan teslimat / durum | Kaynak |
|---|---|---|
| Hakan Koço | Kod dondurma, RC ve iki prova kararlarının sahibi; nihai onay ayrıca kontrol edilecek. | #68, #75 |
| Abdulkahhar Türkoğlu | #69 UAT ve rapor kabul belgelerini PR'a taşıdı; henüz birleşmedi. | PR #172 |
| Mert Yanık | Rapor #7/#8 birleşti; final teslim paketi ve son slayt içeriği hazırladı, önceki rapor düzeltmesi incelemede. | PR #155, #156, #157; #77 |
| Ümit Efe Özkaleli | Rapor ekranları ve demo/sunum akışı develop'a birleşti; son ekran görüntüleri kontrol edilmeli. | PR #151, #152; #78 |
| Mustafa Şahin | Stabilizasyon ve güvenlik düzeltmeleri develop'a birleşti; sunum mimarisi PR'da. | PR #161, #166, #174 |
| Buğra Durmuş | Staging/geri yükleme ve yedek demo için kod teslimatı develop'a birleşti; prova/video kontrolü açık. | PR #162, #163; #80 |
| Utku Uzun | Rapor E2E teslimatı develop'a birleşti; final Test Raporu v1 ve nihai regresyon incelemesi sürüyor. | PR #160, #145 |

## Haftaya yapılacaklar — 7 Aralık final
| Kişi | Yapılacak iş | Kart |
|---|---|---|
| Hakan Koço | RC/v1.0 ve kapanış onayı; sunum provası kararları. | #75 |
| Abdulkahhar Türkoğlu | #172 onayı sonrası nihai ürün kabulü ve müşteri sunumu. | #69, #76 |
| Mert Yanık | #157 inceleme takibi; #77 paket/slayt onayı; PDF/PPTX ve haftalık rapor eklerinin teslimi. | #77 |
| Ümit Efe Özkaleli | Gerçek ekran görüntüleri, demo kaydı ve sunum makinesi kontrolü. | #78 |
| Mustafa Şahin | Mimari anlatım PR #174 incelemesi; demo destek. | #79 |
| Buğra Durmuş | Staging/backup kanıtlarını ve yedek demo prosedürünü kontrol. | #73, #80 |
| Utku Uzun | Final regresyon, Test Raporu ve sabah smoke sonucu. | #74, #81 |

## Riskler ve not
**Sonraki takvim güncellemesi (11 Aralık):** 15 Aralık kod dondurma, 21 Aralık final teslim hedefi Hakan'ın ekip duyurusuyla bildirildi. Yukarıdaki 7 Aralık hedefi, bu tarihsel haftanın özgün planıdır; geçerli yeni teslim tarihi değildir.
**Açık inceleme bağımlılıkları (11 Aralık güncellemesi):** #145, #172 ve ilgili kalan PR'lar; **#157 Hakan onayı ve CI başarısı sonrasında 11 Aralık'ta birleşti**. Sprint 8'in 6 Aralık tarihi değiştirilmeden sonraki güncellemeler ayrı kaydedildi. PR'ın birleştirilmesi ile kullanıcı kabulü/RC onayı farklı işlemlerdir. #40 burndown **Sprint 3'e aittir**, bu sprintin gerçekleşmesi olarak kullanılamaz. Sprint 8 için doğrulanmış günlük burndown dizisi bulunmadığından sayı yazılmadı. Gerçek ekran görüntüsü doğrulanmadığı için temsilî görsel eklenmedi.
