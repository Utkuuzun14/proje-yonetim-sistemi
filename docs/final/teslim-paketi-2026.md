# SEK TECH — Final Teslim Paketi | güncel hedef 21 Aralık 2026

**Sorumlu:** Mert Yanık · **Kart:** [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77) · **Güncelleme:** 14 Aralık 2026. Güncel ekip takvimi: **15 Aralık kod dondurma, 21 Aralık final teslim**. **İncelemeye hazır; nihai onay ve bazı bağımlılıklar açık.**

Bu belge teslim dosyalarını, kanıt bağlantılarını ve onay kapılarını tek yerde toplar. Ürün sahibinin/öğretim üyesinin nihai kabulü, yalnızca belgenin hazırlanmış olmasından çıkarılamaz.

## 1. Ürün belgeleri
- [SRS v1.1](../SEK_TECH_SRS_v1.1.md) — gereksinimler.
- [Birleşik doküman v0.9](dokuman-v0.9.md) — mimari, kurulum, kullanım, API ve sınırlamalar; nihai kabul bekliyor.
- [Teknik mimari](../backend/teknoloji-notu-ve-mimari.md) — katmanlar; [PR #174](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/174) mimari sunum anlatımı 9 Aralık’ta birleşti.
- [Kurulum README](../../README.md), [Backend README](../../server/README.md), [Docker Compose](../../docker-compose.yml), [staging Compose](../../docker-compose.staging.yml).
- [API sözleşmesi](../backend/api-sozlesmesi.md) ve [OpenAPI](../../server/src/docs/openapi.yaml).
- [Kullanıcı kılavuzu](../kilavuz.md).

## 2. Haftalık raporlar (ek dizini)
Tüm raporlar GitHub bağlantısıyla erişilebilir; bu derleme, ayrı PDF'lerin tek tek doğrulanmış olduğunu iddia etmez.

| Hafta raporu | Kaynak |
|---|---|
| Rapor #1 | [rapor-01.md](../sprints/rapor-01.md) |
| Rapor #2 | [rapor-02.md](../sprints/rapor-02.md) |
| Rapor #3 | [rapor-03.md](../sprints/rapor-03.md) |
| Rapor #4 | [rapor-04.md](../sprints/rapor-04.md) |
| Rapor #5 | [rapor-05.md](../sprints/rapor-05.md) |
| Rapor #6 | [rapor-06.md](../sprints/rapor-06.md) |
| Rapor #7 (Sprint 6) | [rapor-07.md](../sprints/rapor-07.md), [PR #155](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/155) |
| Rapor #8 (Sprint 7) | [rapor-08.md](../sprints/rapor-08.md), [PR #156](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/156) |
| Rapor #9 (Sprint 8) | [rapor-09.md](../sprints/rapor-09.md), bu PR |

**Tarihsel düzeltme:** Rapor #5/#6 ve 8 Kasım tutanağındaki tarih düzeltmeleri [PR #157](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/157) ile Hakan onayı ve CI başarısı sonrasında 11 Aralık'ta **birleşti** (squash commit `09031f5`).

## 3. Kalite, kabul ve işletim kanıtları
- 14 Aralık 2026, develop `921621f` (#188 sonrası) — [CI 49336819583](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819583) ve [#186 test raporu](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/186) **422/422** otomatik testi doğruluyor (289 Jest sunucu, 108 Vitest istemci, 25 Chromium E2E). Sunucu satır kapsamı %98,1. 7 todo ve manuel D2 tekrarı (#181) bu toplama dahil değil. #186 aynı sonucu yerelde de bildiriyor. 9 Aralık sürüm adayı `v1.0-rc1` (`a75a544`) 418/418 idi. #182 ile #171 kapandı.
- [v0.5 tarihsel kapsam](../test/kapsam-raporu.md): 22 Kasım'da 215 sunucu / 92 istemci / 20 E2E; yeni RC sonucu yerine kullanılmaz.
- [PR #145 — Test Raporu v1](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/145): 10 Aralık’ta birleşti.
- [PR #172 — UAT ve demo senaryosu](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172): 9 Aralık’ta birleşti. Rapor UAT 7/7.
- [PR #162 — staging/geri yükleme](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/162), [PR #163 — Docker'sız yedek demo](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/163), [PR #166 — giriş sınırı düzeltmesi](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/166): **birleşti**. PR'lardaki prova/test kanıtları, final sürümde ayrı onay gerektirir.
- [PR #173 — yedek demo iyileştirmesi](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/173): 9 Aralık’ta birleşti.
- [#68 — RC kararı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/68), [#75 — v1.0 etiketi ve iki prova](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/75), [#76 — prova](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/76): karar/prova kanıtları ve nihai sürüm etiketi ekip tarafından teyit edilecek.

## 4. Sunum ve teslim hazırlığı
- [Final slayt içeriği](final-sunum.md), [önceki slayt taslağı](sunum-slayt-taslagi.md), [ekran akışı](../frontend/sunum-akisi.md).
- [Düzenlenebilir PPTX](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Demo videosu](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/921621f8085101d7328e41e0c3865c1a55bf7084/docs/final/demo-video.mp4) (#187, 00:05, 02:15, 00:25, 00:55, 01:35).
- V2 sunumu yerel uygulamadan on gerçek [ekran kesiti](sunum-kalite-kontrol.md) kullanır. [Çevrimdışı paket](SEK_TECH_Final_Sunum_Paketi.zip) videoyu içerir.

## 5. Son kontrol / onay kapıları
- [x] #157 tarihsel rapor düzeltmesi Hakan onayı ve başarılı CI ardından birleştirildi.
- [ ] #186 incelemesi ve manuel D2 tekrarı (#181).
- [ ] Hakan'ın 15 Aralık kod dondurma / v1.0 / 21 Aralık teslim kararlarının ilgili issue/etiket üzerinden nihai teyidi.
- [ ] İki prova kaydı ve #78 teyidi.
- [x] Sunum PPTX/PDF ve #187 video bağlantısı.
- [ ] Öğretim üyesi ve ekip kontrolü.

**Durum:** Belge ve derleme hazırdır; yukarıdaki dış bağımlılıklar nedeniyle #77'nin bütün Definition of Done ölçütleri tamamlandı diye kapatılmamalıdır. Refs #77.

[Konuşmacı notları](konusmaci-notlari.md) · [Mert’in iki dakikası](mert-raporlama.md) · [V2 raporlama ekranı](v2/oran.png)

## 14 Aralık ekleri

- Haftalık ek dizini 1–9 yukarıda. [10. hafta Markdown](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/0053c0fb4e70ef84454f5f114a93dadf65764186/docs/sprints/rapor-10.md) ve [PDF](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/0053c0fb4e70ef84454f5f114a93dadf65764186/docs/sprints/rapor-10.pdf) #189 dalında. [On haftanın çevrimdışı eki](haftalik-ekler.zip) Markdown kopyalarını içerir.
- [#49 MVP raporu](../sprints/rapor-05.md) ve [8 Kasım planı](../tutanaklar/2026-11-08-sprint-4-kararlari.md). #157 düzeltmesi geçerlidir. [23 Kasım UAT](../urun/48-mvp-uat-ve-ara-demo.md) 7/7 senaryo kabulünü gösterir. 8 Kasım toplantı gerçekleşmesi, tarihli Sprint 4 paydası ve günlük kalan iş serisi doğrulanmadı. #40 Sprint 3 verisidir.
- [#56 kullanım ve dönem seçimi](../kilavuz.md), [#63 API karşılaştırması](rapor-dogrulama.md), [#70 taslak](dokuman-v0.9.md).
- [Karar 16 tutanağı](../tutanaklar/2026-12-09-karar-16.md) 9 Aralık’ta üye yönetimi istisnası getirdi. #185, #187 ve #188 14 Aralık’ta birleşti. [#81](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/81) tam koşuyu kaydediyor. 16 Aralık provası plan aşamasında. #75 kararı ve manuel D2 açık.
