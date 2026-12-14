# Sürüm Notları — v1.0

| Alan | Değer |
|---|---|
| Kart | #180 · Final |
| Hazırlayan | Mustafa Şahin (Backend / API dokümantasyonu) |
| Sürüm | `v1.0` (etiket: Hakan, #75; 15 Aralık kod dondurma sonrası) · RC: `v1.0-rc1` = develop `a75a544` (9 Aralık, #68) |
| Önceki sürüm | `v0.5` · `main` @ `edb4118` (22 Kasım 2026, ara demo) |
| İlgili | [Mimari anlatımı](mimari-anlatimi.md) · [Test Raporu](../test/test-raporu.md) · [API sözleşmesi](../backend/api-sozlesmesi.md) · Swagger: `/api/docs` |

> Bu belge 15 Aralık kod dondurmasından önce yazıldı ve üye yönetimi ekranını (#185) içerir; #185'ten sonra birleştirilmelidir. Dondurmaya kadar giren başka bir PR olursa etiketten önce buraya eklenir.

## 1. Modüller

| Kod | Modül | v1.0'da |
|---|---|---|
| M1 | Proje & Görev Yönetimi | Proje oluşturma, düzenleme, silme; görev oluşturma, kişiye atama, To Do / In Progress / Done; Kanban panosu; görev detayı, durum geçmişi (değiştiren kişinin adıyla, #182) ve yorumlar |
| M2 | Kullanıcı & Rol Yönetimi | Yönetici ve Ekip Üyesi rolleri; Yönetici kullanıcı ekler ve rol değiştirir; proje ayrıntısında üye listesi; Yönetici arayüzden üye ekler ve onay penceresiyle çıkarır, Ekip Üyesi listeyi yalnız görür (#179 → #185). Sunucu tarafı mevcut uç noktalarla karşılandı, API değişmedi |
| M3 | Takvim & Zaman Yönetimi | Görev tarihlerinin takvimde gösterimi; salt okunur Gantt (zaman çizelgesi) |
| M4 | Doküman & Dosya Paylaşımı | Projeye dosya yükleme ve indirme (yalnız proje üyeleri); görev yorumları |
| M5 | Raporlama & Analiz | Proje ilerleme yüzdesi, kişi bazlı tamamlama, tarih aralığı raporu (üç temel rapor) |

## 2. API v1.0

- OpenAPI `1.0.0`: [`server/src/docs/openapi.yaml`](../../server/src/docs/openapi.yaml), çalışan sunucuda `/api/docs`.
- **19 yol, 27 işlem (uç nokta)**: sağlık 1, kimlik doğrulama 3, kullanıcılar 4, projeler ve üyelik 7, görevler, geçmiş ve yorumlar 7, dosyalar 3, raporlar 2.
- Her uç nokta Swagger'da belgeli. `server/tests/unit/openapi.test.js` her CI koşusunda router'daki yollarla belgeyi karşılaştırır; belgesiz uç nokta CI'ı kırar (#72, #161).
- Yanıt biçimi her uçta aynı: başarıda `{ data }`, hatada `{ error: { code, message } }`.

## 3. Güvenlik kontrolleri

| Kontrol | Ayrıntı | Kaynak |
|---|---|---|
| Parola saklama | bcrypt, en az 12 tur | SRS FR-02 |
| Oturum | Tek 8 saatlik JWT, refresh token yok. Üretimde `JWT_SECRET` zorunlu, yoksa sunucu açılmaz | SRS FR-02, #72 |
| Yetki | Rol tabanlı (`authorize`) + proje üyeliği kontrolü; üye olmayan proje verisini göremez | SRS FR-03 |
| Giriş sınırı | IP + e-posta başına 15 dakikada 5 hatalı deneme, IP başına toplam tavan 500; yanıtı bekleyen istekler de sayılır; `Retry-After` döner | #146, #164, #165 → #166 |
| Girdi | İstek gövdeleri ve rapor sorgusu şemayla doğrulanır; SQL parametreli; JSON gövde sınırı 1 MB (413); doğrulamadan kaçan VT veri hataları 500 yerine 400 / 409 döner | #72, #103 |
| Dosyalar | Yüklenen dosyalar statik sunulmaz, yalnız yetki kontrollü `GET /api/files/:id/download` ile | FR-13/14 |
| HTTP başlıkları | `helmet`; CORS kaynağı `CORS_ORIGIN` ortam değişkeniyle | — |
| Bağımlılıklar | `react-router` / `react-router-dom` 7.18.4 → **7.18.5** (GHSA-2rq8-3rm6-2w8f, GHSA-qhgm-jj2j-75wj). `npm audit --omit=dev`: `client` 0, `server` 0 | #180 |

`react-router` açıkları SSR ve turbo-stream deserializer ile ilgili; uygulamada SSR yok, gerçek risk düşüktü. Yine de `npm audit` temiz çıksın diye yama sürümüne geçildi.

## 4. Kalite

Ayrıntı ve sayılar [Test Raporu](../test/test-raporu.md)'nda. Her PR'da CI: sunucu ve istemci testleri, sıfırdan Docker Compose kurulumu, uçtan uca (Playwright) testler ve staging dağıtımı. `v1.0-rc1`'de açık hata yok (§6).

## 5. Bilinen sınırlamalar

- **Tek token (SRS FR-02):** 8 saat sonra yeniden giriş gerekir; refresh token ve "beni hatırla" yok.
- **Gantt salt okunur:** tarihler görev formundan değiştirilir, çizelgede sürükleme yok.
- **Raporlar:** üç temel rapor var; günlük / haftalık / aylık ayrı raporlar dönem sonrası kapsam.
- **Giriş sınırı sayaçları bellekte:** tek sunucu örneği için yeterli; birden çok örnekte ortak depoya (ör. Redis) taşınmalı. Sunucu yeniden başlarsa sayaçlar sıfırlanır.
- **Otomatik E2E yalnız Chromium'da;** Firefox manuel kontrolle doğrulandı (#172). Yük testi kapsam dışı.
- **Üye ekleme yalnız kayıtlı kullanıcılar arasından:** davet e-postası yok; kullanıcı önce kayıt olur ya da Yönetici ekler.
- Örnek veriyle çalışan "Arayüz önizlemesi" giriş sayfasından kaldırıldı (#185, #168); doğrudan rota geliştirme amaçlı duruyor.

## 6. v0.5'ten bu yana öne çıkanlar

- Raporlama API'si ve ekranları (#150, #151), rapor doğruluk ve E2E testleri (#144, #160)
- Backend stabilizasyonu ve Swagger v1 (#72 → #161)
- Giriş sınırı: okul ağında toplu kilit sorunu (#146) ve eşzamanlı deneme açığı (#164, #165) giderildi (#154, #158, #166)
- Görev geçmişinde üye olmayan kişinin adı (#171 → #182)
- Projeye arayüzden üye ekleme ve çıkarma (#179 → #185)
- Staging dağıtımı ve geri yükleme provası (#73 → #162), yedek demo betiği (#80, #169 → #163, #173)
- Demo verisi (#159), mimari anlatımı (#79 → #174)
- `react-router` güvenlik yaması (#180)
