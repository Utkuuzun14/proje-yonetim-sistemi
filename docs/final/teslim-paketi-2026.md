# SEK TECH — Final Teslim Paketi | 7 Aralık 2026

**Sorumlu:** Mert Yanık · **Kart:** [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77) · **Hazırlık durumu:** 6 Aralık 2026, **incelemeye hazır; nihai onay ve bazı bağımlılıklar açık**.

Bu belge teslim dosyalarını, kanıt bağlantılarını ve onay kapılarını tek yerde toplar. Ürün sahibinin/öğretim üyesinin nihai kabulü, yalnızca belgenin hazırlanmış olmasından çıkarılamaz.

## 1. Ürün belgeleri
- [SRS v1.1](../SEK_TECH_SRS_v1.1.md) — gereksinimler.
- [Birleşik doküman v0.9](dokuman-v0.9.md) — mimari, kurulum, kullanım, API ve sınırlamalar; nihai kabul bekliyor.
- [Teknik mimari](../backend/teknoloji-notu-ve-mimari.md) — katmanlar; [PR #174](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/174) mimari sunum anlatımı **incelemede**, birleşmeden develop teslimatı sayılmaz.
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

**Tarihsel düzeltme:** Rapor #5/#6 ve 8 Kasım tutanağına ilişkin [PR #157](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/157) **açıktır**. İncelenip birleşmeden, develop üzerindeki ilgili eski tamamlanma ifadeleri düzelmiş sayılmamalı.

## 3. Kalite, kabul ve işletim kanıtları
- [v0.5 test kapsamı](../test/kapsam-raporu.md): **22 Kasım tarihli** 215 sunucu / 92 istemci / 20 E2E, güncel RC sonucu değildir.
- [PR #145 — Test Raporu v1](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/145): **açık**, nihai rapor olarak kabul edilmeden önce inceleme gerekir.
- [PR #172 — UAT ve demo senaryosu](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172): **açık**; 7/7 rapor UAT beyanları PR kapsamındadır, develop'a birleştiği iddia edilmez.
- [PR #162 — staging/geri yükleme](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/162), [PR #163 — Docker'sız yedek demo](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/163), [PR #166 — giriş sınırı düzeltmesi](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/166): **birleşti**. PR'lardaki prova/test kanıtları, final sürümde ayrı onay gerektirir.
- [PR #173 — yedek demo iyileştirmesi](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/173): **incelemede**.
- [#68 — RC kararı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/68), [#75 — v1.0 etiketi ve iki prova](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/75), [#76 — prova](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/76): karar/prova kanıtları ve nihai sürüm etiketi ekip tarafından teyit edilecek.

## 4. Sunum ve teslim hazırlığı
- [Final slayt içeriği](final-sunum.md), [önceki slayt taslağı](sunum-slayt-taslagi.md), [ekran akışı](../frontend/sunum-akisi.md).
- Gerçek ekran görüntüsü ve demo videosu için [#78](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/78), [#80](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/80) kaynakları kontrol edilecek. **Dosya doğrulanmadan temsilî görsel üretilmez.**
- Slayt PPTX ve PDF dışa aktarımı ayrıca teslim paketine eklenmelidir; GitHub'daki Markdown bu dosyaların yerine geçmez.

## 5. Son kontrol / onay kapıları
- [ ] #157 tarihsel rapor düzeltmesinin incelenmesi ve birleşmesi.
- [ ] #145 Test Raporu v1 ve #172 UAT sonuçlarının onaylı sürümde doğrulanması.
- [ ] Hakan'ın RC / v1.0 / kod dondurma kararının ilgili issue/etiket üzerinden teyidi.
- [ ] İki prova, demo ekran görüntüleri ve video linklerinin gerçek kanıtlarla eklenmesi.
- [ ] Nihai belgelerin öğretim üyesi ve ekip kontrolü; sunum PPTX/PDF teslimi.

**Durum:** Belge ve derleme hazırdır; yukarıdaki dış bağımlılıklar nedeniyle #77'nin bütün Definition of Done ölçütleri tamamlandı diye kapatılmamalıdır. Refs #77.
