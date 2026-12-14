# Haftalık Rapor #10 — Final hazırlığı (Sprint 8 sonrası ek hafta)

**Tarih:** 7–12 Aralık 2026 · **Hazırlayan:** Mert Yanık · **Kilometre taşı:** M6

#77 takvimi H9/Sprint 8 (30 Kasım–6 Aralık) ile sona eriyor. 21 Aralık'a ertelenen teslim nedeniyle H10 ek hafta raporudur; resmî Sprint 9 kartı doğrulanmadı.

## Bu hafta yapılanlar (7–12 Aralık kesiti)
| Kişi | Yapılan iş | Kart / PR |
|---|---|---|
| Hakan Koço | 9 Aralık RC kararı ve Karar 16 üyelik istisnası. | #68, #168 |
| Abdulkahhar Türkoğlu | UAT/demo senaryosu birleşti; Firefox D2 hariç tamamlandı. | #172, #181 |
| Mert Yanık | #157 birleşti, #175 kapandı, #178 Slayt 8 ve tarih güncellendi; CI başarılı, inceleme açık. | #157, #175, #178 |
| Ümit Efe Özkaleli | Üye yönetimi ve MP4 demo PR'ları onaylı, açık. | #185, #187 |
| Mustafa Şahin | Yedek demo düzeltmesi ve mimari anlatım birleşti; router yaması açık. | #173, #174, #188 |
| Buğra Durmuş | Görev geçmişi kişi adı düzeltmesi birleşti; eski WebM açık. | #182, #183 |
| Utku Uzun | Test Raporu v1 ve API sözleşmesi birleşti; RC/Firefox güncellemesi açık. | #145, #176, #186 |

## Backend
#182 kişi adı düzeltmesiyle #171 kapandı. #176 IP tavanı 500 sözleşme düzeltmesi; #173 yedek demo API adresi değiştiğinde yeniden derleme; #174 mimari anlatım birleşti.

## Frontend
#185 üye ekleme/çıkarma, 403/409 ve önizleme bağlantısının kaldırılması; 108 istemci testi ve Chromium E2E PR kanıtı. #187 2:25 H.264 MP4, önce #185 sonra #187. #184/#183 eski alternatifler açık. #188 react-router 7.18.5 yaması ve sürüm notları açık; PR beyanında client/server audit 0.

## Test ve CI
6 Aralık RC: 289 sunucu + 104 istemci + 24 E2E = 417/417; satır kapsamı %98,1 (dal %89,6, fonksiyon %100); 2 Aralık p95 ≤ 8 ms. 9 Aralık #68 kararı: v1.0-rc1, develop a75a544, CI/Staging yeşil, açık hata 0. #145 10 Aralık, #172 9 Aralık birleşti; rapor UAT 7/7. Firefox 142.0.1 D2 hariç başarılı (#181/#186). #178 CI 48783920677; #185 CI 48324589649 ve Staging 48324589638; #187 CI 48325719436; #186 CI 48847455156; #188 CI 48838007349 ve Staging 48838007347: tamamı başarılı. Ayrı PR koşuları son entegre regresyon değildir. #157 merge 09031f5, önceki head CI başarılı; merge commit için pull_request koşusu bulunmadı.

## Dokümantasyon ve kararlar
#157, #145, #172, #173, #174, #176, #182 birleşti; #178 açık. Karar 16 (9 Aralık #168): eksik Must üyelik ekranı dondurma istisnası; önizleme bağlantısı kaldırılır, D2 yeniden koşulur. 15 Aralık kod dondurma, 16 Aralık civarı v1.0 hedefi, 16/18 Aralık önerilen provalar, 21 Aralık final. P1 #77/#178 final paket, Karar 16 tutanağı, nihai test güncellemesi. P2 #63/#70 açık; #155/#156 birleşmiş olsa da PDF karşılaştırması ve bütün DoD kanıtları doğrulanmadı. #49/#56 tarihsel düzeltme birleşti; kart kapanışı ayrı takip edilir.

## Haftaya yapılacaklar
| Kişi | Yapılacak iş | Kart |
|---|---|---|
| Hakan Koço | Dondurma, v1.0, iki prova ve kapanış raporu. | #75 |
| Abdulkahhar Türkoğlu | #185 sonrası D2, prova ve kabul kanıtı. | #181, #76 |
| Mert Yanık | #178 onayı, Karar 16, PDF/PPTX ve #63/#70 kanıtları. | #77, #63, #70 |
| Ümit Efe Özkaleli | #185 ardından #187; #184 kapatma ve ekran kanıtları. | #179, #78, #80 |
| Mustafa Şahin | #188 birleşme, #186 inceleme, sürüm notları. | #180 |
| Buğra Durmuş | #183 kapatma, yedek demo kontrolü. | #80 |
| Utku Uzun | D2 ve son entegre regresyon, #186 final test raporu. | #74, #181 |

## Riskler (12 Aralık itibarıyla)
#185/#187/#188 açık; son entegre CI ve D2 bekliyor. Üye çıkarma atanan görevlerde kişi adını etkileyebilir; demo yeni projede yapılmalı. H10 günlük burndown bulunmadı; #40 yalnız Sprint 3. Gerçek ekran görüntüsü doğrulanmadığından eklenmedi. Nihai kabul/prova tamamlandı sayılmadı.

## 14 Aralık 2026 güncellemesi

7–12 Aralık kaydından sonra ekip #185 üye yönetimini, #187 MP4 demo videosunu ve #188 react-router düzeltmesini develop dalına aldı. #178 dalına düzenlenebilir sunum ve PDF eklendi (f8809bf).

#188 sonrası develop `921621f` üzerinde CI ve Staging başarılı. #186, CI ve yerel koşu için 422/422 otomatik test bildiriyor (289 sunucu, 108 istemci, 25 Chromium E2E). Sunucu satır kapsamı %98,1. Yedi todo bu toplama dahil değil. 9 Aralık v1.0-rc1 (`a75a544`) sonucu 418/418 idi.

Üye ekleme E2E testi geçti. Firefox D2 manuel tekrarı (#181), #186 incelemesi, v1.0 kararı (#75) ve prova kanıtları (#76) ayrıca izleniyor. Final teslim hedefi 21 Aralık.

#178 açık. PPTX, PDF ve konuşma notları PR dalında bulunuyor. develop dalına henüz birleşmedi. #186 da açık. #81’de 14 Aralık tam koşusu kayıtlı.

Takvim • #168 ve #188, 15 Aralık kod dondurma hedefini destekliyor. 15 Aralık 21.00 sunum teslim saati ekip teyidi bekliyor. #81’de 16 Aralık prova öncesi kontrol planlanıyor. #181’de 16 ve 18 Aralık öneri. 21 Aralık final hedefi korunuyor. v1.0 etiketi henüz yok.

## Kaynaklar
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/68
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/168
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/releases/tag/v1.0-rc1
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793503
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/48783920677
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/185
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/186
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/187
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/188
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/develop/docs/sablonlar/haftalik-rapor.md
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819583
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819791
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/181
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/178
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/81
- https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/75
