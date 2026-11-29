# Test Raporu — v1 (Sürüm Adayı)

| | |
|---|---|
| Proje | SEK TECH · Proje Yönetim Sistemi |
| Kart | #74 · Sprint 7 ("Tam regresyon ve Test Raporu v1") · M5 |
| Sorumlu | Utku Uzun (Test Uzmanı / CI Sorumlusu) |
| Onay | Hakan Koço (Proje Yöneticisi) |
| Sürüm | RC etiketi ⏳ · `main` @ ⏳ *(RC atılınca doldurulacak)* |
| Önceki sürüm | `v0.5` · `main` @ `edb4118` (22 Kasım 2026, ara demo) |
| Test dönemi | 23 – 29 Kasım 2026 (H8) |
| İlgili | [Test Planı](test-plani.md) · [Test Stratejisi](test-stratejisi.md) · [Regresyon Listesi](regresyon-listesi.md) · [Kapsam Raporu](kapsam-raporu.md) · [Test Turu #1](test-turlari/tur-01.md) |

> **Durum: İSKELET.** Bu belge RC haftası boyunca doldurulur. `⏳` ile işaretli hücreler RC ölçümünü bekler.
> v0.5 sütunları 22 Kasım ölçümüdür ve karşılaştırma için tutulur. "RC öncesi" sütunları 25 Kasım'da develop `cfb6e0c` üzerinde
> koşulan tam otomatik regresyondur (rapor modülü hariç). RC'de yalnız rapor modülü eklenip kısa tekrar koşulacak.
> **29 Kasım güncellemesi:** Rapor API'si (#150) ve rapor ekranları (#151) onaylı, ancak henüz develop'ta değil. Rapor testleri
> bu dallar üzerinde yerelde koşuldu (§3.1, §4). #148 ve #149 #138 ile kapandı (§6). İki yeni kararsız test düzeltildi (§3.3).

## 1. Özet ve RC kararı

| Çıkış kriteri ([Test Planı §5](test-plani.md)) | Durum | Kanıt |
|---|---|---|
| Kritik ve Yüksek önemde açık hata yok | ⏳ | §6 |
| Orta önemdeki açık hatalar için karar verilmiş | ⏳ | §6.3 |
| Tam regresyon geçti (otomatik + manuel) | ⏳ | §3, §4 |
| Smoke testi yayın ortamında geçti | ⏳ | §5.1 |
| Temel performans ölçüldü | ⏳ | §5.2 |
| Sistem yayın ortamında çalışıyor (Buğra) | ⏳ | §5.1 |

**Karar:** ⏳ *RC uygun / koşullu uygun / uygun değil + gerekçe*

## 2. Kapsam ve ortam

**Test edilen:** M1 Proje & Görev, M2 Kullanıcı & Rol, M3 Takvim & Kanban & Gantt, M4 Dosya & Yorum, M5 Raporlama (#64, #65, #66).
**Test edilmeyen:** WON'T maddeleri; COULD maddeleri ([Test Planı §1](test-plani.md)); yük/stres testi (yalnız temel yanıt süresi).

| Ortam | Sürüm | Ne koşuldu |
|---|---|---|
| CI (GitHub Actions) | ⏳ RC commit | Birim, API, istemci bileşen, Docker Compose smoke, E2E |
| Yerel (Docker Compose, Windows 11) | develop `cfb6e0c` (25 Kasım, RC öncesi) · RC ⏳ | Tüm otomatik katmanlar, kapsam, performans |
| Staging (`docker-compose.staging.yml`) | ⏳ | Manuel regresyon (§7 maddeleri), UAT |
| Yayın (production) | ⏳ | Smoke |

**Tarayıcılar:** Chrome ⏳, Firefox ⏳ · **Ekranlar:** 1920×1080 ⏳, 1366×768 ⏳, tablet 768 px ⏳

## 3. Otomatik testler

### 3.1 Koşulan / geçen / başarısız

| Katman | Araç | v0.5 (22 Kasım) | RC öncesi (25 Kasım) | RC: koşulan | Geçen | Başarısız | Atlanan / todo |
|---|---|---|---|---|---|---|---|
| Sunucu birim + API | Jest + Supertest | 215 geçti, 7 todo | 215/215 geçti, 7 todo (14 dosya) | ⏳ | ⏳ | ⏳ | ⏳ |
| ↳ Rapor doğruluğu (`reports.api.test.js`, #144) | Jest + Supertest | — (yazıldı, #65 bekliyor) | — (#65 yok) · **28 Kas, #150 dalında: 24/24** | ⏳ | ⏳ | ⏳ | ⏳ |
| İstemci bileşen | Vitest + Testing Library | 92 geçti | 92/92 geçti (10 dosya) | ⏳ | ⏳ | ⏳ | ⏳ |
| Docker Compose smoke | `scripts/compose-smoke.mjs` | geçti | 2/2 adım geçti | ⏳ | ⏳ | ⏳ | — |
| E2E | Playwright (Chromium) | 20 geçti, 6 dosya | 18/20 → düzeltmeyle 20/20 (#147, §3.3) | ⏳ | ⏳ | ⏳ | ⏳ |
| ↳ Raporlar (`reports.spec.js`, `test/rapor-e2e`) | Playwright (Chromium) | — | — · **29 Kas, develop + #150 + #151 yerelde: 4/4, 3 tekrarda 12/12** | ⏳ | ⏳ | ⏳ | ⏳ |
| **Toplam** | | **327 + smoke** | **327/327 + smoke** (2 test düzeltmesiyle) | ⏳ | ⏳ | ⏳ | ⏳ |

CI çalışması (RC): ⏳ *bağlantı* · Artefaktlar: `coverage-server`, `playwright-report`

**Rapor modülüyle ara ölçüm (28 Kasım, #150 dalı + #144 testleri, yerel):** sunucu 259 geçti, 7 todo, 266 test (16 dosya).
4 tam koşunun birinde giriş sınırı pencere testi zamanlama yüzünden düştü (§3.3), diğer 3 koşu temiz.

### 3.2 Kapsam

| Katman | v0.5 satır | RC öncesi satır / dal | RC satır | RC dal | Hedef |
|---|---|---|---|---|---|
| Sunucu (`server/src`) | %97,7 | %97,7 / %87,6 · #150 dalında %97,9 / %88,0 | ⏳ | ⏳ | ≥ %90 |
| İstemci (`client/src`) | %86,6 | %86,7 / %81,6 | ⏳ | ⏳ | — (izleniyor) |

Ayrıntı: [Kapsam Raporu](kapsam-raporu.md).

### 3.3 Kararsız (flaky) testler

| Test | Belirti | Kök neden | Çözüm |
|---|---|---|---|
| Giriş rate-limit (R-AUTH-07) | Yavaş makinede ara sıra 429 yerine 401 | Test, sabit zaman penceresine sığmıyordu; uygulama hatası değil | Pencere genişletildi (#139) |
| Kanban sürükle-bırak (TS-KNB-01/02) | Yerelde (Windows) her seferinde zaman aşımı, PATCH gitmiyor. CI'da (Linux) geçiyor | `dragTo` sütunun ortasına bırakıyor. Windows yazı tiplerinde sütun 720 px görünümden uzun, orta nokta ekran dışında kalıyor. Uygulama hatası değil (1400 px görünümde değişikliksiz geçti) . İlk düzeltme (sabit üst nokta) CI'da tersine bozuldu: kart sütunun altındayken sürükleme sırasında sayfa kayıyor, bırakma kayboluyordu | Kart hedef sütunda kendi ekran yüksekliğine bırakılıyor, kaydırma gerekmiyor (#147, f6e56d5). Windows'ta 3 tekrarda 6/6, CI yeşil |
| Dosyalar başlığı (TS-DSY-01…03) | 29 Kas: yerelde (Windows) her seferinde düşüyor, develop CI'da geçiyor | #138'den sonra başlık proje adı yüklenince `<proje> · Dosyalar` oluyor, yüklenirken kısa süre yalnız `Dosyalar`. Test ara başlığı bekliyordu: yavaş CI ara hâli yakalıyor, hızlı makinede ara hâl hiç görünmüyor. Uygulama hatası değil | Son başlık bekleniyor (#147, 32fd2d2); #149 için regresyon kontrolü de oldu. Yerelde 2 tekrarda 12/12, CI yeşil |
| Giriş sınırı pencere testi (R-AUTH-07) | 28 Kas: kapsam ölçümü açıkken 4 tam koşunun 1'inde düştü, tek başına koşunca geçiyor | #139'daki zamanlama sorununun kalıntısı: kapsam ölçümü bcrypt sürelerini uzatıyor | İzleniyor. RC koşusunda tekrarlarsa pencere yeniden genişletilecek |

## 4. Regresyon sonuçları

Liste: [Regresyon Listesi](regresyon-listesi.md). Sonuç: ✅ geçti · ❌ kaldı (hata no) · ⏸ bloke · — koşulmadı

| Alan | Senaryo sayısı | Otomatik | Manuel | ✅ | ❌ | ⏸ | Not |
|---|---|---|---|---|---|---|---|
| 1. Altyapı ve kurulum | 4 | 4 | 0 | 4 | 0 | 0 | RC öncesi |
| 2. Kimlik doğrulama | 7 | 7 | 0 | 7 | 0 | 0 | RC öncesi · eşzamanlı giriş bulgusu #146 listede yoktu, R-AUTH-08 listeye eklendi (29 Kas); #154 ara düzeltme olarak giriyor, tam çözüm (IP + e-posta) Buğra'da |
| 3. Roller ve yetki | 6 | 6 | 0 | 6 | 0 | 0 | RC öncesi |
| 4. Projeler ve üyelik | 4 | 4 | 0 | 4 | 0 | 0 | RC öncesi |
| 5. Görevler, Kanban, yorumlar | 12 | 12 | 0 | 12 | 0 | 0 | RC öncesi · R-KNB-01/02 #147 ile · R-YRM-03 manuel kısmı ⏳ |
| 6a. Takvim / Gantt | TS-TKV-01…03, TS-GNT-01 | ✅ | — | 4 | 0 | 0 | RC öncesi |
| 6b. Dosyalar | TS-DSY-01…04 | ✅ | — | 4 | 0 | 0 | RC öncesi · 29 Kas başlık beklemesi düzeltildi (#147, §3.3) |
| 6c. Raporlar | R-01…R-07 | API ✅ 24/24 (#144, #150 dalında) · E2E ✅ 4/4 (`reports.spec.js`, yerel) | ✅ tarayıcı (#151 incelemesi) | — | — | 7 | Testler yerelde geçti; #150 ve #151 onaylı/incelendi, develop'a girince CI'da koşulup ✅ sayılacak · #143 kabul planı |
| 7. Manuel kontroller | 4 | — | 4 | ⏳ | ⏳ | ⏳ | §4.1 |

### 4.1 Manuel kontroller

| ID | Kontrol | Chrome | Firefox | Not |
|---|---|---|---|---|
| R-M-01 | Görsel tutarlılık, responsive (1366, 1920, tablet 768) | ✅ | ⏳ | 6 ekran × 3 genişlik, hiçbirinde yatay kaydırma yok. Tablette takvim ızgarası etiketli, kaydırılabilir bölge içinde yatay kayıyor (tasarım gereği). Dosyalar başlığı proje adı yerine "Proje #1 dosyaları" (bulgu M-2) |
| R-M-02 | Klavye ile gezinme, odak görünürlüğü, renk kontrastı | ⚠️ | ⏳ | Giriş ve Kanban'da sekme sırası mantıklı, her öğede odak halkası var. "İçeriğe geç" bağlantısı ana içeriğe odaklıyor. Klavyeyle giriş ve durum değiştirme çalışıyor. Form alanlarının hepsi etiketli. **Kontrast:** kenar çubuğundaki kullanıcı adı ve rol 2,77:1 (AA için 4,5:1 gerekir), tüm ekranlarda (bulgu M-1). Diğer metinlerin hepsi AA'yı geçiyor |
| R-M-03 | Boş / yükleniyor / hata durumları (her ekran) | ✅ | ⏳ | **Boş:** görev, takvim ve dosyada açıklayıcı mesaj var. **Yükleniyor:** 6 ekranda da `aria-live` ile duyuruluyor. **Hata:** API kapalıyken 7–9 sn sonra hata mesajı ve "Tekrar dene" / "Listeyi yenile" çıkıyor, API açılınca düğme veriyi geri getiriyor. Mesajlar ekranlar arasında farklı ("Sunucu zamanında yanıt vermedi" / "İşlem tamamlanamadı"), işlevi etkilemiyor |
| R-M-04 | Sunum senaryosu baştan sona | ⏳ | — | |

Chrome sütunu: 25 Kasım, yerel Docker Compose, Claude masaüstü uygulamasının tarayıcısı (Chromium). Kontrast WCAG 2.1 formülüyle, sayfadaki hesaplanmış renklerden ölçüldü. Firefox ve R-M-04 elle koşulacak.

| Bulgu | Önem (öneri) | Açıklama | Kayıt |
|---|---|---|---|
| M-1 | Düşük | Kenar çubuğunda kullanıcı adı ve rol metni `rgb(92,110,102)`, arka plan `rgb(16,43,41)`: kontrast 2,77:1 (WCAG AA 4,5:1) | #148 · #138 ile kapandı, yeni oran **9,42:1** ✅ |
| M-2 | Düşük | Dosyalar ekranının başlığı proje adı yerine kimlik gösteriyor ("Proje #1 dosyaları"). Görevler ve Takvim ekranları proje adını gösteriyor | #149 · #138 ile kapandı ✅ |

### 4.2 Kullanıcı kabul testleri (Abdulkahhar)

| Kapsam | Sonuç | Kaynak |
|---|---|---|
| MVP akışı | ✅ | #136 (`docs/uat/`) |
| Takvim, dosya, kılavuz | ✅ | #137 |
| Raporlama modülü (R-01…R-07) | ⏳ · ön kontrol: #151 tarayıcıda gerçek veriyle denendi, sayılar VT ile birebir (Utku, 28 Kas) | #143 kabul planı · kabul #62 |

## 5. Smoke ve temel performans

### 5.1 Smoke

| # | Kontrol | Yerel / CI | Staging | Yayın |
|---|---|---|---|---|
| S-01 | `docker compose up --build` sonrası VT, API, arayüz sağlıklı | ✅ | ⏳ | ⏳ |
| S-02 | `/api/health` 200, VT bağlantısı var | ✅ | ⏳ | ⏳ |
| S-03 | Yönetici girişi → proje listesi | ✅ | ⏳ | ⏳ |
| S-04 | Görev oluştur → Kanban'da taşı → yenile, kalıcı | ✅ (E2E) | ⏳ | ⏳ |
| S-05 | Dosya yükle → indir | ✅ (E2E) | ⏳ | ⏳ |
| S-06 | Rapor ekranı açılır, sayılar seed ile tutarlı | ⏸ develop'ta yok · yerelde #150 + #151 ile ✅ (28 Kas, seed proje 1: 6 görev, %50, VT ile aynı) | ⏳ | ⏳ |
| S-07 | Swagger `/api/docs` açılır | ✅ | ⏳ | ⏳ |

### 5.2 Temel performans

SRS v1.1 §4.1'e göre 50 kullanıcı / 200 ms hedefleri dönem sonrası kapasite hedefidir. Bu dönem için ölçüt
[Test Stratejisi](test-stratejisi.md)'ndeki "rapor uç noktaları seed verisiyle < 1 sn" ve TS-RPR-05'tir.
Ek olarak SRS'in istediği ölçüm koşulları kayda geçirilir.

Araç: `scripts/perf-smoke.mjs`. Geçici bir proje ve görev veri seti oluşturur, uç noktaları ölçer, sonra projeyi siler.
Çıktısı bu bölüme yapıştırılacak Markdown tablosudur. Ölçüm koşullarını (donanım, veri seti, eşzamanlılık, tekrar) kendisi yazar.
Giriş her zaman sıralı ölçülür (bkz. §6.2, #146).

#### RC öncesi ölçüm (25 Kasım, develop `cfb6e0c`, yerel Docker Compose)

**Ölçüm koşulları:** 2026-11-25 15:41 UTC · http://localhost:5000 · Windows_NT 10.0.26200 · 20 × 13th Gen Intel(R) Core(TM) i7-13700H · 15.6 GB RAM · Node v24.21.0
· veri seti: 200 görevli geçici proje + seed verisi · 50 ölçüm/uç nokta, 5 ısınma · eşzamanlı istemci: 1 · araç: `scripts/perf-smoke.mjs`

| Uç nokta | Hedef | p50 (ms) | p95 (ms) | Maks (ms) | İstek/sn | Sonuç |
|---|---|---|---|---|---|---|
| `POST /api/auth/login (sıralı)` | < 1 sn | 118 | 134.4 | 146.9 | 8.4 | ✅ |
| `GET /api/auth/me` | < 1 sn | 7 | 9.7 | 14.4 | 135.5 | ✅ |
| `GET /api/projects` | < 1 sn | 7.5 | 9.3 | 9.7 | 131.3 | ✅ |
| `GET /api/projects/:id` | < 1 sn | 8.8 | 10.9 | 15.2 | 110.1 | ✅ |
| `GET /api/projects/:id/tasks (200 görev)` | < 1 sn | 11.2 | 17.1 | 19 | 80.9 | ✅ |
| `GET /api/projects/:id/tasks (durum + kişi + tarih filtresi)` | < 1 sn (FR-09) | 5.6 | 9.2 | 11.1 | 164.6 | ✅ |
| `PATCH /api/tasks/:id (durum)` | < 1 sn | 10.2 | 12.6 | 13 | 99.8 | ✅ |
| `GET /api/tasks/:id/history` | < 1 sn | 4.3 | 8 | 14.3 | 204.5 | ✅ |

| İstemci | Hedef | Ölçülen |
|---|---|---|
| Üretim paketi (4 dosya, gzip) | ≤ 2 MB (SRS §4.1) | 114.1 KB (ham 373.8 KB) ✅ |

- GET /api/projects/:id/reports/progress: uç nokta yok (404), ölçülmedi — #65 birleşince tekrar koşulacak.
- GET /api/projects/:id/reports/range: uç nokta yok (404), ölçülmedi — #65 birleşince tekrar koşulacak.

Ek ölçüm (23 Kasım): 500 görev ve 10 eşzamanlı istemciyle girişler hariç tüm uç noktalarda p95 ≤ 84 ms.

#### RC ölçümü

⏳ *staging'de, rapor uç noktaları dahil, betik çıktısı buraya*

## 6. Hata istatistikleri

Kaynak: GitHub Issues, `bug` etiketi ([Test Planı §7](test-plani.md)). Sayım tarihi: 29 Kasım 2026 · RC sayımı ⏳

### 6.1 Önem ve duruma göre

| Önem | Açılan | Kapanan | Açık |
|---|---|---|---|
| Kritik | 0 | 0 | 0 |
| Yüksek | 2 | 2 | 0 |
| Orta | 3 | 2 | 1 (#146) |
| Düşük | 3 | 3 | 0 |
| **Toplam** | **8** | **7** | **1** |

### 6.2 Hata listesi

| # | Başlık | Önem | Modül | Bulan | Açılış | Kapanış | Süre | Düzelten PR | Regresyon testi |
|---|---|---|---|---|---|---|---|---|---|
| #104 | Ekip Üyesi tüm kullanıcı listesini görebiliyor (RBAC eksik) | Yüksek | Kullanıcılar | Tur #1 | 29 Eki | 30 Eki | 1 gün | #109 | R-ROL-04 |
| #110 | `GET /api/users/:id` ile Ekip Üyesi başkasının e-postasını görüyor | Yüksek | Kullanıcılar | #109 incelemesi | 30 Eki | 1 Kas | 2 gün | #124 | R-ROL-04 |
| #102 | `GET /api/users/:id` büyük sayıda 500 dönüyor | Orta | Kullanıcılar | Tur #1 | 29 Eki | 30 Eki | 1 gün | #108 | API |
| #103 | 1 MB üstü gövde 413 yerine 500 dönüyor | Orta | Altyapı | Tur #1 | 29 Eki | 30 Eki | 1 gün | #108 | R-INF-04 |
| #105 | Dizi gövdede doğrulama mesajı İngilizce | Düşük | Altyapı | Tur #1 | 29 Eki | 30 Eki | 1 gün | #108 | API |
| #146 | Aynı IP'den eşzamanlı **başarılı** girişler giriş kilidini tetikliyor: 5'ten fazla eşzamanlı istekte 429, ardından doğru parola da 15 dk 429 | Orta | Kimlik doğrulama | Performans ölçümü | 23 Kas | | | #154 (ara düzeltme, Hakan 29 Kas) | R-AUTH-08 ⏳ |
| #148 | Kenar çubuğunda kullanıcı adı ve rol kontrastı 2,77:1 (WCAG AA 4,5:1) | Düşük | Arayüz | Manuel kontrol (R-M-02) | 25 Kas | 28 Kas | 3 gün | #138 | R-M-02 (manuel) |
| #149 | Dosyalar ekranı başlığı proje adı yerine kimlik gösteriyor | Düşük | Arayüz | Manuel kontrol (R-M-01) | 25 Kas | 28 Kas | 3 gün | #138 | `ProjectFiles.test.tsx`, TS-DSY-01…03 (#147) |
| ⏳ | *RC haftası bulguları* | | | | | | | | |

**Özet:** Ortalama kapanma süresi 1,7 gün (7 kapanan). 7 hatanın 6'sı için otomatik regresyon testi var; #148 (kontrast) manuel kontrolle (R-M-02) izleniyor. Yüksek önemdeki iki hata da
yetki (veri sızıntısı) sınıfında, ikisi de API testleriyle kalıcı olarak korunuyor. ⏳ *RC sonrası güncellenecek.*

### 6.3 Açık hatalar ve kararlar

| # | Önem | Karar (düzelt / ertele / kabul et) | Gerekçe | Karar veren |
|---|---|---|---|---|
| #146 | Orta | Ara düzeltme + tam çözüm | #154 kalıcı 15 dk kilidi kaldırıyor, ara düzeltme olarak giriyor. Aynı anda gelen 6. ve sonraki doğru girişler yine bir kez 429 alıyor; tam çözüm (IP + e-posta anahtarı) ayrı PR, Çarşamba 2 Aralık. Sunum önlemi: oturumlar sunumdan önce açılır (#152) | Hakan (29 Kas) |

### 6.4 Süreç bulguları (hata dışı)

| Bulgu | Etki | Önlem |
|---|---|---|
| PR dalı eski develop'a dayanınca onaylar "merge-base changed" ile düşüyordu | M3 zinciri 1 gün gecikti | "Update branch" açıldı (22 Kasım). PR sahibi dalını güncelliyor, sonra başkası onaylıyor |
| #137'deki kılavuz, var olmayan bir uç noktayı anlatıyordu | Belge hatası, kodda değil | İncelemede yakalandı, 2abb86a ile düzeltildi |
| Arayüz metnini değiştiren #138 E2E testini güncellemedi; develop CI şans eseri yeşil kaldı | Dosyalar testleri zamanlamaya bağlı hale geldi (§3.3) | Arayüz metni değişen PR'ların incelemesinde E2E de yerelde koşulacak (#138 incelemesinde yapılmamıştı) |
| Rapor PR'ları (#150, #151) yazılmış ve onaylanmış, ama freeze günü develop'a girmemiş | Rapor modülü CI'da koşulamadı | Onaylı PR'ın sahibi aynı gün birleştirir; ⏳ RC sonrası değerlendirilecek |
| ⏳ | | |

## 7. Bilinen sınırlamalar ve riskler

| Konu | Açıklama |
|---|---|
| Tarayıcı | E2E yalnız Chromium'da koşuyor; Firefox manuel (R-M-01) |
| Performans | Yük/stres testi kapsam dışı; yalnız tek kullanıcılı yanıt süresi |
| İstemci kapsamı | CI'da ölçülmüyor, yerel ölçüm |
| Rapor gün sınırı | Rapor sorguları günü VT saat dilimiyle (UTC) hesaplıyor; Türkiye saatiyle 00:00–03:00 arasında oluşturulan görev önceki güne düşüyor. Sunumu etkilemez, RC sonrası kart önerildi (#150 incelemesi) |
| ⏳ | |

## 8. Ekler

- CI çalışması (RC): ⏳
- Playwright raporu artefaktı: ⏳
- Kapsam artefaktı: ⏳
- Performans ham çıktısı: ⏳
