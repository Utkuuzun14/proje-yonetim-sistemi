# SEK TECH — Final Teslim Paketi | güncel hedef 21 Aralık 2026

**Sorumlu:** Mert Yanık · **Kart:** [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77) · **Güncelleme:** 11 Aralık 2026. Güncel ekip takvimi: **15 Aralık kod dondurma, 21 Aralık final teslim**. **İncelemeye hazır; nihai onay ve bazı bağımlılıklar açık.**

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

**Tarihsel düzeltme:** Rapor #5/#6 ve 8 Kasım tutanağındaki tarih düzeltmeleri [PR #157](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/157) ile Hakan onayı ve CI başarısı sonrasında 11 Aralık'ta **birleşti** (squash commit `09031f5`).

## 3. Kalite, kabul ve işletim kanıtları
- [6 Aralık RC CI sonucu](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793503): **417/417 otomatik test başarılı** (289 sunucu, 104 istemci, 24 E2E); satır kapsamı **%98,1** (dal %89,6, fonksiyon %100). Açık kritik/yüksek hata **0**, #171 düşük öncelik. 2 Aralık'ta p95 ≤ 8 ms ve staging/geri yükleme kanıtları kaydedildi. Bu ölçüm RC'nin belirtilen SHA'sına aittir; sonraki değişikliklere otomatik taşınamaz.
- [v0.5 tarihsel kapsam](../test/kapsam-raporu.md): 22 Kasım'da 215 sunucu / 92 istemci / 20 E2E; yeni RC sonucu yerine kullanılmaz.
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
- [x] #157 tarihsel rapor düzeltmesi Hakan onayı ve başarılı CI ardından birleştirildi.
- [ ] #145 Test Raporu v1 ve #172 UAT sonuçlarının onaylı sürümde doğrulanması.
- [ ] Hakan'ın 15 Aralık kod dondurma / v1.0 / 21 Aralık teslim kararlarının ilgili issue/etiket üzerinden nihai teyidi.
- [ ] İki prova, demo ekran görüntüleri ve video linklerinin gerçek kanıtlarla eklenmesi.
- [ ] Nihai belgelerin öğretim üyesi ve ekip kontrolü; sunum PPTX/PDF teslimi.

**Durum:** Belge ve derleme hazırdır; yukarıdaki dış bağımlılıklar nedeniyle #77'nin bütün Definition of Done ölçütleri tamamlandı diye kapatılmamalıdır. Refs #77.
