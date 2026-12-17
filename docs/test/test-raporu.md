# Test Raporu — v1 (Sürüm Adayı)

| | |
|---|---|
| Proje | SEK TECH · Proje Yönetim Sistemi |
| Kart | #74 · Sprint 7 ("Tam regresyon ve Test Raporu v1") · M5 |
| Sorumlu | Utku Uzun (Test Uzmanı / CI Sorumlusu) |
| Onay | Hakan Koço (Proje Yöneticisi) |
| Sürüm | **RC: `v1.0-rc1` = develop `a75a544`** (9 Aralık 2026, Hakan, #68) · tam koşu `1092e34` (CI) ve `ce3bfda` (yerel); sonrasında giren #173, #182 ve doküman PR'ları `a75a544`'te CI + Staging ile doğrulandı · **Son tam koşu (kod dondurma): develop `921621f`** (14 Aralık 2026, #188 sonrası, #81) · `main` ve v1.0 ⏳ (#75) |
| Önceki sürüm | `v0.5` · `main` @ `edb4118` (22 Kasım 2026, ara demo) |
| Test dönemi | 23 – 30 Kasım 2026 (H8) · RC öncesi son tam koşu: 30 Kasım, develop `4ef9b63` |
| İlgili | [Test Planı](test-plani.md) · [Test Stratejisi](test-stratejisi.md) · [Regresyon Listesi](regresyon-listesi.md) · [Kapsam Raporu](kapsam-raporu.md) · [Test Turu #1](test-turlari/tur-01.md) |

> **Durum: v1, RC koşusu tamam (6 Aralık CI, develop `1092e34`; 7 Aralık yerel Docker tekrarı ve performans, `ce3bfda`).** Otomatik regresyon, kapsam, performans, staging ve hata istatistikleri RC commit'inde dolu (§1). **9 Aralık:** Hakan RC'yi verdi (`v1.0-rc1`). Firefox kontrolü #172 ile geldi (§4.1), #171 #182 ile kapandı, **açık hata 0** (§6). **14 Aralık:** #185 (üye ekleme ekranı), #187 (demo videosu) ve #188 (react-router yaması + sürüm notları) develop'a girdi; kod donduruldu. develop `921621f` üzerinde son tam koşu CI'da ve yerelde **422/422** (§1, "Son tam koşu"). **Test önerisi: v1.0'a hazır.** Bekleyen: D2 manuel tekrarı (Abdulkahhar, #181), `main` + v1.0 etiketi (Hakan, #75).
> v0.5 sütunları 22 Kasım ölçümüdür ve karşılaştırma için tutulur. "RC öncesi" sütunları 25 Kasım'da develop `cfb6e0c` üzerinde
> koşulan tam otomatik regresyondur (rapor modülü hariç). RC'de yalnız rapor modülü eklenip kısa tekrar koşulacak.
> **29 Kasım güncellemesi:** Rapor API'si (#150) ve rapor ekranları (#151) onaylı, ancak henüz develop'ta değil. Rapor testleri
> bu dallar üzerinde yerelde koşuldu (§3.1, §4). #148 ve #149 #138 ile kapandı (§6). İki yeni kararsız test düzeltildi (§3.3).
> **30 Kasım güncellemesi:** #150, #151, #153 (rapor modülü), #144 (rapor testleri), #154 + #158 (#146 tam çözüm) ve #159 (demo verisi)
> develop'a girdi. develop `4ef9b63` üzerinde, VT sıfırdan kurularak (init + 002–004 + seed) tam otomatik regresyon koşuldu:
> **sunucu 263/263 (7 todo) · istemci 104/104 · E2E 24/24 (rapor E2E #160 dahil)**. Açık hata yok (§6). Kapsam ve performans ölçüldü,
> rapor uç noktaları dahil (§3.2, §5.2). RC'yi bekleyen: staging/yayın smoke'u (#73), Firefox ve sunum manuel kontrolleri (#69), RC etiketi (#68).

## 1. Özet ve RC kararı

| Çıkış kriteri ([Test Planı §5](test-plani.md)) | Durum | Kanıt |
|---|---|---|
| Kritik ve Yüksek önemde açık hata yok | ✅ (9 Ara: açık hata yok · #164 6 Ara #166 ile, #171 9 Ara #182 ile kapandı) | §6 |
| Orta önemdeki açık hatalar için karar verilmiş | ✅ (#146 ve #165 düzeltildi, kapandı; açık Orta yok) | §6.3 |
| Tam regresyon geçti (otomatik + manuel) | Otomatik ✅ **son koşu `921621f`'de 422/422** (sunucu 289, istemci 108, E2E 25; CI + yerel) · `v1.0-rc1`'de 418/418 · Manuel: Chrome ✅ (Utku 25 Kas; Abdulkahhar 5 Ara, #172) · Firefox ✅ (Abdulkahhar 9 Ara, Firefox 142.0.1, #172) · D2: üye ekleme ekranı #185 ile geldi, otomatik E2E (`project-members.spec.js`) ✅, manuel tekrar Abdulkahhar'da (#181) | §3, §4 |
| Smoke testi yayın ortamında geçti | Yerel ✅ · Staging ✅ RC commit'inde (CI `Staging` işi + 3 Ara yerel) · Yayın: staging ile aynı yapılandırma (#162 kapsam notu) | §5.1 |
| Temel performans ölçüldü | ✅ RC commit'inde (7 Ara, `ce3bfda`, yerel Docker: tüm p95 ≤ 18,4 ms, giriş 69 ms, paket 115 KB gzip) | §5.2 |
| Sistem yayın ortamında çalışıyor (Buğra) | ✅ staging dağıtımı ve 32 sn geri yükleme provası RC commit'inde CI'da geçti (#73 kapandı) | §5.1 |

**Karar (30 Kasım, RC öncesi):** *Koşullu uygun.* Ürün tarafında RC'yi engelleyen bulgu yok. RC etiketi, staging smoke'u (#73) ve
Firefox/sunum manuel kontrolü (#69) tamamlanınca Perşembe 3 Aralık'ta #68'den verilir.

**Güncelleme (1 Aralık, Utku):** *Koşullu uygun, ek koşul:* #164 (Kritik) düzeltilip yeniden test edilmeden RC verilemez.
#158 ile gelen giriş sınırlayıcı, aynı hesaba eşzamanlı gönderilen yanlış parolaları sınırlamıyor (100 / 100 değerlendirildi).
Bulgu #158 incelemesinde (29 Kas) ölçülmüştü, ama inceleme yorumu PR birleşmeden gönderilemedi. 1 Aralık'ta develop `0e188c7` üzerinde yeniden doğrulandı.
Düzeltme küçük (hesap anahtarında devam eden istekleri de saymak). #165 (Orta, IP tavanı) için karar §6.3'te.

**RC koşusu (6 Aralık, Utku):** #166 Mustafa'nın onayıyla develop'a girdi (`1092e34`), #164 ve #165 kapandı.
RC commit'inde CI ([çalışma](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793503)) temiz kurulumla: **sunucu 289/289 (7 todo, 18 dosya) · istemci 104/104 (11 dosya) · E2E 24/24 · Docker Compose smoke ✅**.
Sunucu kapsamı: komut %97,17 · dal %89,55 · fonksiyon %100 · satır %98,1. Staging dağıtımı ve geri yükleme provası ([çalışma](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793509)): tüm adımlar ✅, geri yükleme 32 sn.
**Yerel RC tekrarı (7 Aralık, Utku):** develop `ce3bfda` (`1092e34` + #167, yalnız doküman), Docker Compose ile sıfırdan derlendi (Windows 11).
Sunucu **289/289** (7 todo, 18 dosya), kapsam komut %97,17 · dal %89,55 · fonksiyon %100 · satır %98,1 (CI ile birebir) · istemci lint ✅, derleme ✅, **104/104** · Docker Compose smoke **2/2** · E2E (Chromium) **24/24** · performans: tüm uç noktalar p95 ≤ 18,4 ms, giriş 69 ms (§5.2). CI ve yerel sonuçlar aynı.
Not: Docker Desktop'ın önceki çökmesi `node:22-alpine` temel imajını bozmuştu (istemci derlemesi `dist` üretmeden geçiyordu); imaj ve derleme önbelleği silinip yeniden indirildi. Uygulama hatası değil.

**Son tam koşu — kod dondurma (14 Aralık, Utku, #81):** #188 develop'a girdikten sonra (`921621f`), kod dondurmanın son commit'inde tüm otomatik katmanlar iki ortamda koşuldu.

| Katman | CI ([çalışma](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819583)) | Yerel (Linux, PostgreSQL 16 + Node 22, VT sıfırdan: init + 002–004 + seed) |
|---|---|---|
| Sunucu birim + API (Jest) | ✅ 289/289, 7 todo (18 dosya) | ✅ 289/289, 7 todo (18 dosya) |
| Sunucu kapsamı | komut %97,17 · dal %89,55 · fonksiyon %100 · satır %98,1 | birebir aynı |
| İstemci lint + bileşen (Vitest) + derleme | ✅ 108/108 (11 dosya) | ✅ lint 0 uyarı · 108/108 · derleme ✅ (JS 114 KB gzip) |
| Tam sistem smoke (`compose-smoke.mjs`) | ✅ (Docker Compose) | ✅ 2/2 (nginx eşdeğeri `/api` vekili ile) |
| E2E (Playwright, Chromium) | ✅ 25/25 (üye ekleme E2E'si dahil) | ✅ 25/25 |
| Bağımlılık denetimi (`npm audit`) | 0 açık | sunucu 0 · istemci 0 |
| Staging dağıtımı + geri yükleme ([çalışma](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819791)) | ✅ geri yükleme 32 sn | — (Buğra #80'de yedek ortamı son develop ile ayrıca doğruladı) |

**Toplam: 422/422 geçti, 0 başarısız, 0 kararsız (flaky).** RC'ye göre fark: +3 istemci testi (#185), +1 E2E (üye ekleme), sunucu değişmedi. Açık hata 0 (§6).

**Test önerisi (14 Aralık, Utku): ✅ v1.0'a hazır.** Kritik/Yüksek/Orta açık hata yok, kod dondurma commit'inde tüm otomatik regresyon CI'da ve yerelde yeşil. Açık kalan tek madde manuel D2 tekrarı (#181, Abdulkahhar); otomatik karşılığı geçti. `main` birleştirmesi ve v1.0 etiketi Hakan'da (#75).

**Test önerisi (Utku, RC):** *RC uygun.* Kritik/Yüksek ve Orta açık hata yok. Açık kalan: Firefox görsel kontrolü (#172, Abdulkahhar) ve #171 (Düşük, sunumda Proje 1 kullanılarak önlendi). **RC kararı ve etiket Hakan'da (#68, #75).**

**RC kararı (9 Aralık, Hakan):** `v1.0-rc1` = develop `a75a544` ([CI](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/48320664292) ve [Staging](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/48320664346) yeşil). Aynı gün #182 (#171 düzeltmesi), #173 (yedek demo betiği), #172, #174, #176 girdi. Firefox ✅, açık hata 0. Test tarafında RC için açık madde kalmadı.

**Güncelleme (2 Aralık, Utku):** Düzeltme #166'da (Utku yazdı), inceleme bekliyor; **#164 ve #165 hâlâ açık, RC koşulu sürüyor.**
Kendi gözden geçirmemde #166'nın ilk hâlinde bir eksik çıktı: farklı hesaplara eşzamanlı deneme IP tavanını aşabiliyordu (tavan 50 iken 200/200). İkinci commit'te düzeltildi (50/200), testi eklendi.

**RC öncesi birleşik deneme (2 Aralık):** develop `0e188c7` + #161 + #162 + #163 + #166 + #152, yerelde geçici dalda birleştirildi. Çakışma yok.
Sunucu 289 geçti, 7 todo (18 dosya) · istemci 104/104 · E2E yerelde 24/24, staging'de 24/24 · staging betiği 4/4 adım.
Performans: tüm uç noktalar p95 ≤ 8 ms (rapor uçları 3,9 ms), giriş 67,8 ms. **Bu RC koşusu değildir;** PR'lar develop'a girince RC commit'inde tekrarlanır. VT volume'ü sıfırlanmadan koşuldu.

## 2. Kapsam ve ortam

**Test edilen:** M1 Proje & Görev, M2 Kullanıcı & Rol, M3 Takvim & Kanban & Gantt, M4 Dosya & Yorum, M5 Raporlama (#64, #65, #66).
**Test edilmeyen:** WON'T maddeleri; COULD maddeleri ([Test Planı §1](test-plani.md)); yük/stres testi (yalnız temel yanıt süresi).

| Ortam | Sürüm | Ne koşuldu |
|---|---|---|
| CI (GitHub Actions) | develop `1092e34` (RC adayı, 6 Ara) | Birim, API, istemci bileşen, Docker Compose smoke, E2E, staging + geri yükleme ✅ |
| Yerel (Docker Compose, Windows 11) | develop `cfb6e0c` (25 Kasım, RC öncesi) · **`ce3bfda` (7 Ara, RC)** ✅ | Tüm otomatik katmanlar, kapsam, performans |
| Yerel (Linux, PostgreSQL 16 + Node 22, Docker'sız; compose ile aynı SQL sırası) | develop `4ef9b63` (30 Kasım, RC öncesi son koşu) | Tüm otomatik katmanlar, sunucu kapsamı, performans |
| Staging (`docker-compose.staging.yml`) | #162 dalı (1 Ara), birleşik deneme (2 Ara) · RC ⏳ | Smoke, E2E ✅ · manuel regresyon ve UAT ⏳ (#69) |
| Yayın (production) | ⏳ | Smoke |

**Tarayıcılar:** Chrome ⏳, Firefox ⏳ · **Ekranlar:** 1920×1080 ⏳, 1366×768 ⏳, tablet 768 px ⏳

## 3. Otomatik testler

### 3.1 Koşulan / geçen / başarısız

| Katman | Araç | v0.5 (22 Kasım) | RC öncesi (25 Kasım) | 30 Kasım (develop `4ef9b63`): koşulan | Geçen | Başarısız | Atlanan / todo |
|---|---|---|---|---|---|---|---|
| Sunucu birim + API | Jest + Supertest | 215 geçti, 7 todo | 215/215 geçti, 7 todo (14 dosya) | 270 (16 dosya) | 263 | 0 | 7 todo |
| ↳ Rapor doğruluğu (`reports.api.test.js`, #144) | Jest + Supertest | — (yazıldı, #65 bekliyor) | — (#65 yok) · **28 Kas, #150 dalında: 24/24** | dahil | dahil | 0 | — |
| İstemci bileşen | Vitest + Testing Library | 92 geçti | 92/92 geçti (10 dosya) | 104 (11 dosya) | 104 | 0 | — |
| Docker Compose smoke | `scripts/compose-smoke.mjs` | geçti | 2/2 adım geçti | CI'da (develop yeşil) | — | — | — |
| E2E | Playwright (Chromium) | 20 geçti, 6 dosya | 18/20 → düzeltmeyle 20/20 (#147, §3.3) | 24 (7 dosya) | 24 | 0 | — |
| ↳ Raporlar (`reports.spec.js`, #160) | Playwright (Chromium) | — | — · **29 Kas, develop + #150 + #151 yerelde: 4/4, 3 tekrarda 12/12** | 4 | 4 | 0 | — |
| **Toplam** | | **327 + smoke** | **327/327 + smoke** (2 test düzeltmesiyle) | **398** | **391** | **0** | **7 todo** |

30 Kasım koşusu develop'a giren tüm PR'lardan sonra yapıldı; rapor E2E dosyası #160 dalından alındı. RC etiketinde CI çalışması bağlanacak: ⏳ · Artefaktlar: `coverage-server`, `playwright-report`

**Rapor modülüyle ara ölçüm (28 Kasım, #150 dalı + #144 testleri, yerel):** sunucu 259 geçti, 7 todo, 266 test (16 dosya).
4 tam koşunun birinde giriş sınırı pencere testi zamanlama yüzünden düştü (§3.3), diğer 3 koşu temiz.

### 3.2 Kapsam

| Katman | v0.5 satır | RC öncesi satır / dal | RC satır | RC dal | Hedef |
|---|---|---|---|---|---|
| Sunucu (`server/src`) | %97,7 | %97,7 / %87,6 · #150 dalında %97,9 / %88,0 | **%98,1** (RC, 6 Ara) · %97,7 (30 Kas) | **%89,55** (RC) · %86,6 (30 Kas) | ≥ %90 ✅ |
| İstemci (`client/src`) | %86,6 | %86,7 / %81,6 | ⏳ (yerel ölçüm aracı RC'de) | ⏳ | — (izleniyor) |

30 Kasım sunucu ölçümü: komut %96,8 · dal %86,6 · fonksiyon %100 · satır %97,7 (752 satırın 735'i).

Ayrıntı: [Kapsam Raporu](kapsam-raporu.md).

### 3.3 Kararsız (flaky) testler

| Test | Belirti | Kök neden | Çözüm |
|---|---|---|---|
| Giriş rate-limit (R-AUTH-07) | Yavaş makinede ara sıra 429 yerine 401 | Test, sabit zaman penceresine sığmıyordu; uygulama hatası değil | Pencere genişletildi (#139) |
| Kanban sürükle-bırak (TS-KNB-01/02) | Yerelde (Windows) her seferinde zaman aşımı, PATCH gitmiyor. CI'da (Linux) geçiyor | `dragTo` sütunun ortasına bırakıyor. Windows yazı tiplerinde sütun 720 px görünümden uzun, orta nokta ekran dışında kalıyor. Uygulama hatası değil (1400 px görünümde değişikliksiz geçti) . İlk düzeltme (sabit üst nokta) CI'da tersine bozuldu: kart sütunun altındayken sürükleme sırasında sayfa kayıyor, bırakma kayboluyordu | Kart hedef sütunda kendi ekran yüksekliğine bırakılıyor, kaydırma gerekmiyor (#147, f6e56d5). Windows'ta 3 tekrarda 6/6, CI yeşil |
| Dosyalar başlığı (TS-DSY-01…03) | 29 Kas: yerelde (Windows) her seferinde düşüyor, develop CI'da geçiyor | #138'den sonra başlık proje adı yüklenince `<proje> · Dosyalar` oluyor, yüklenirken kısa süre yalnız `Dosyalar`. Test ara başlığı bekliyordu: yavaş CI ara hâli yakalıyor, hızlı makinede ara hâl hiç görünmüyor. Uygulama hatası değil | Son başlık bekleniyor (#147, 32fd2d2); #149 için regresyon kontrolü de oldu. Yerelde 2 tekrarda 12/12, CI yeşil |
| Giriş sınırı pencere testi (R-AUTH-07) | 28 Kas: kapsam ölçümü açıkken 4 tam koşunun 1'inde düştü, tek başına koşunca geçiyor | #139'daki zamanlama sorununun kalıntısı: kapsam ölçümü bcrypt sürelerini uzatıyor | İzleniyor. 30 Kasım'da kapsam ölçümü açık ve kapalı iki tam koşuda tekrarlamadı. RC koşusunda tekrarlarsa pencere yeniden genişletilecek |

## 4. Regresyon sonuçları

Liste: [Regresyon Listesi](regresyon-listesi.md). Sonuç: ✅ geçti · ❌ kaldı (hata no) · ⏸ bloke · — koşulmadı

| Alan | Senaryo sayısı | Otomatik | Manuel | ✅ | ❌ | ⏸ | Not |
|---|---|---|---|---|---|---|---|
| 1. Altyapı ve kurulum | 4 | 4 | 0 | 4 | 0 | 0 | RC öncesi |
| 2. Kimlik doğrulama | 8 | 8 | 0 | 8 | 0 | 0 | ⚠️ 1 Ara: listede olmayan iki senaryoda gerileme bulundu, #164 (eşzamanlı kaba kuvvet) ve #165 (IP tavanı); R-AUTH-09/10 olarak listeye eklendi (1 Ara) · R-AUTH-08 (#146) eklendi · #154 ara düzeltme + #158 tam çözüm (IP + e-posta anahtarı, yalnız 401 sayılır) 30 Kas'ta develop'ta, `rateLimit.api.test.js` geçti |
| 3. Roller ve yetki | 6 | 6 | 0 | 6 | 0 | 0 | RC öncesi |
| 4. Projeler ve üyelik | 4 | 4 | 0 | 4 | 0 | 0 | RC öncesi |
| 5. Görevler, Kanban, yorumlar | 12 | 12 | 0 | 12 | 0 | 0 | RC öncesi · R-KNB-01/02 #147 ile · R-YRM-03 manuel kısmı ⏳ |
| 6a. Takvim / Gantt | TS-TKV-01…03, TS-GNT-01 | ✅ | — | 4 | 0 | 0 | RC öncesi |
| 6b. Dosyalar | TS-DSY-01…04 | ✅ | — | 4 | 0 | 0 | RC öncesi · 29 Kas başlık beklemesi düzeltildi (#147, §3.3) |
| 6c. Raporlar | R-01…R-07 | API ✅ (#144, develop) · E2E ✅ 4/4 (#160) | ✅ tarayıcı (#151 incelemesi, 29 Kas ekran turu) | 7 | 0 | 0 | 30 Kas: #150, #151, #153, #144 develop'ta. Demo verisi (#159) ile 10 görev / %40 / 3 geciken API'den doğrulandı · canlı kabul #62 |
| 7. Manuel kontroller | 4 | — | 4 | 4 | 0 | 0 | Chrome + Firefox (9 Ara) · D2 üye ekleme ekranını bekliyor (#179) · §4.1 |

### 4.1 Manuel kontroller

| ID | Kontrol | Chrome | Firefox | Not |
|---|---|---|---|---|
| R-M-01 | Görsel tutarlılık, responsive (1366, 1920, tablet 768) | ✅ | ✅ | 6 ekran × 3 genişlik, hiçbirinde yatay kaydırma yok. Tablette takvim ızgarası etiketli, kaydırılabilir bölge içinde yatay kayıyor (tasarım gereği). Dosyalar başlığı proje adı yerine "Proje #1 dosyaları" (bulgu M-2) |
| R-M-02 | Klavye ile gezinme, odak görünürlüğü, renk kontrastı | ⚠️ → ✅ (#148) | ✅ | Giriş ve Kanban'da sekme sırası mantıklı, her öğede odak halkası var. "İçeriğe geç" bağlantısı ana içeriğe odaklıyor. Klavyeyle giriş ve durum değiştirme çalışıyor. Form alanlarının hepsi etiketli. **Kontrast:** kenar çubuğundaki kullanıcı adı ve rol 2,77:1 (AA için 4,5:1 gerekir), tüm ekranlarda (bulgu M-1). Diğer metinlerin hepsi AA'yı geçiyor. **#148 ile düzeltildi (28 Kas, #138): yeni oran 9,42:1** |
| R-M-03 | Boş / yükleniyor / hata durumları (her ekran) | ✅ | ✅ | **Boş:** görev, takvim ve dosyada açıklayıcı mesaj var. **Yükleniyor:** 6 ekranda da `aria-live` ile duyuruluyor. **Hata:** API kapalıyken 7–9 sn sonra hata mesajı ve "Tekrar dene" / "Listeyi yenile" çıkıyor, API açılınca düğme veriyi geri getiriyor. Mesajlar ekranlar arasında farklı ("Sunucu zamanında yanıt vermedi" / "İşlem tamamlanamadı"), işlevi etkilemiyor |
| R-M-04 | Sunum senaryosu baştan sona | ✅ (D2 hariç) | ✅ (D2 hariç) | Abdulkahhar, #69 UAT ([Manuel Kontrol Listesi](manuel-kontrol-listesi.md) §D): D1, D3–D9 geçti. D2 (arayüzden üye ekleme) yapılamıyor, hazır üyelikli projeyle geçildi; #179 girince yeniden koşulacak |

Chrome sütunu: 25 Kasım, yerel Docker Compose, Claude masaüstü uygulamasının tarayıcısı (Chromium). Kontrast WCAG 2.1 formülüyle, sayfadaki hesaplanmış renklerden ölçüldü. Firefox sütunu ve R-M-04: Abdulkahhar, 9 Aralık, develop `55cdef0`, Firefox 142.0.1 (Playwright'ın Firefox derlemesi, otomasyon destekli; C2–C3 API süreci gerçekten durdurularak canlı). A–C üç genişlikte (1366, 1920, 768) geçti, yatay taşma yok; B klavye akışı fareye dokunmadan. Kaynak: `docs/urun/69-uctan-uca-uat-ve-demo-v1.md` §1.3 (#172).

**29 Kasım ekran turu bulguları (hata değil, sunumu etkileyen):** (1) Arayüzde projeye üye ekleme ekranı yok (API'de `POST /api/projects/:id/members` var); yeni açılan projeye arayüzden ekip üyesi eklenemiyor. §D2 adımı bu yüzden şu an arayüzden koşulamaz; karar #68'de. (2) Giriş sayfasındaki "Arayüz önizlemesi" sahte veriyle ayrı bir arayüz açıyor; sunumda gerçek uygulama kullanılacak.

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
| S-01 | `docker compose up --build` sonrası VT, API, arayüz sağlıklı | ✅ | ✅ `staging-deploy.sh` (3 kapsayıcı sağlıklı) | ⏳ |
| S-02 | `/api/health` 200, VT bağlantısı var | ✅ | ✅ doğrudan ve nginx üzerinden | ⏳ |
| S-03 | Yönetici girişi → proje listesi | ✅ | ✅ (E2E, nginx üzerinden) | ⏳ |
| S-04 | Görev oluştur → Kanban'da taşı → yenile, kalıcı | ✅ (E2E) | ✅ (E2E) | ⏳ |
| S-05 | Dosya yükle → indir | ✅ (E2E) | ✅ (E2E) | ⏳ |
| S-06 | Rapor ekranı açılır, sayılar seed ile tutarlı | ✅ (30 Kas, develop; E2E R-01…R-05 · demo verisi #159: 10 görev, %40, 3 geciken) | ✅ demo verisi 10 / %40 / 3 (betik + E2E R-01…R-05) | ⏳ |
| S-07 | Swagger `/api/docs` açılır | ✅ | ✅ (`127.0.0.1:5001/api/docs`, yalnız yerelden) | ⏳ |

Staging sütunu: 1 Aralık, #162 dalı (`4799772`, henüz birleşmedi) yerelde `scripts/staging-deploy.sh` ile kuruldu (Docker Compose, Windows 11). Betiğin 4 adımı (kapsayıcılar, nginx → API, giriş, demo raporu, port güvenliği: API ve VT yalnız `127.0.0.1`) ✅. Ardından tüm E2E takımı staging arayüzüne (`:3001`) karşı koşuldu: **24/24**. SPA derin bağlantısı 200. Geri yükleme provası #162'nin CI işinde koşuldu (32 sn, veri birebir).

**3 Aralık tekrarı:** #162 birleştikten sonra develop `c9644b1` ile yerel staging yeniden kuruldu: betik 4/4 adım, E2E 24/24, Swagger 200. VT volume'ü sıfırlanmadı. #161 ve #166 bu commit'te yok; RC commit'inde tekrarlanacak.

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

#### RC öncesi son ölçüm (30 Kasım, develop `4ef9b63`, rapor uç noktaları dahil)

**Ölçüm koşulları:** 2026-11-30 13:06 UTC · http://localhost:5000 · Linux 6.18 · 2 × Intel Xeon @ 2.10GHz · 7.8 GB RAM · Node v22.23.5
· veri seti: 200 görevli geçici proje + seed verisi · 50 ölçüm/uç nokta, 5 ısınma · eşzamanlı istemci: 1 · araç: `scripts/perf-smoke.mjs`

| Uç nokta | Hedef | p50 (ms) | p95 (ms) | Maks (ms) | İstek/sn | Sonuç |
|---|---|---|---|---|---|---|
| `POST /api/auth/login (sıralı)` | < 1 sn | 93.1 | 113.2 | 113.8 | 10.6 | ✅ |
| `GET /api/auth/me` | < 1 sn | 1.7 | 4.3 | 4.5 | 512.4 | ✅ |
| `GET /api/projects` | < 1 sn | 2.1 | 5.1 | 16.3 | 378.1 | ✅ |
| `GET /api/projects/:id` | < 1 sn | 2.6 | 4.8 | 6.2 | 341.4 | ✅ |
| `GET /api/projects/:id/tasks (200 görev)` | < 1 sn | 4.7 | 7.3 | 10.7 | 196.5 | ✅ |
| `GET /api/projects/:id/tasks (durum + kişi + tarih filtresi)` | < 1 sn (FR-09) | 2.6 | 4 | 4.4 | 361 | ✅ |
| `PATCH /api/tasks/:id (durum)` | < 1 sn | 3.4 | 6.4 | 9.7 | 261.7 | ✅ |
| `GET /api/tasks/:id/history` | < 1 sn | 2.8 | 4.1 | 4.6 | 354.7 | ✅ |
| `GET /api/projects/:id/reports/progress` | < 1 sn (TS-RPR-05) | 3.1 | 3.9 | 6.1 | 301.5 | ✅ |
| `GET /api/projects/:id/reports/range` | < 1 sn (TS-RPR-05) | 3 | 4.9 | 7.4 | 305.5 | ✅ |

| İstemci | Hedef | Ölçülen |
|---|---|---|
| Üretim paketi (3 dosya, gzip) | ≤ 2 MB (SRS §4.1) | 115.8 KB (ham 381.2 KB) ✅ |

Sonuç: tüm ölçümler p95 < 1000 ms; rapor uç noktaları TS-RPR-05'i (< 1 sn) geniş farkla karşılıyor. Donanım 25 Kasım ölçümünden farklı olduğu için iki tablo mutlak değer olarak karşılaştırılmamalı.

#### RC ölçümü (7 Aralık, develop `ce3bfda`, yerel Docker Compose)

**Ölçüm koşulları:** 2026-12-07 13:53 UTC · http://localhost:5000 · Windows_NT 10.0.26200 · 20 × 13th Gen Intel(R) Core(TM) i7-13700H · 15.6 GB RAM · Node v24.21.0
· veri seti: 200 görevli geçici proje + seed verisi · 50 ölçüm/uç nokta, 5 ısınma · eşzamanlı istemci: 1 · araç: `scripts/perf-smoke.mjs`

| Uç nokta | Hedef | p50 (ms) | p95 (ms) | Maks (ms) | İstek/sn | Sonuç |
|---|---|---|---|---|---|---|
| `POST /api/auth/login (sıralı)` | < 1 sn | 61.7 | 69 | 93.4 | 15.9 | ✅ |
| `GET /api/auth/me` | < 1 sn | 3.9 | 5.7 | 7.2 | 255.6 | ✅ |
| `GET /api/projects` | < 1 sn | 4.1 | 6.1 | 8.6 | 238.6 | ✅ |
| `GET /api/projects/:id` | < 1 sn | 3.7 | 4.9 | 6.8 | 250.2 | ✅ |
| `GET /api/projects/:id/tasks (200 görev)` | < 1 sn | 7.2 | 11.4 | 14.3 | 122.7 | ✅ |
| `GET /api/projects/:id/tasks (durum + kişi + tarih filtresi)` | < 1 sn (FR-09) | 5 | 9.7 | 10.9 | 165.9 | ✅ |
| `PATCH /api/tasks/:id (durum)` | < 1 sn | 11.8 | 18.4 | 19.8 | 80.5 | ✅ |
| `GET /api/tasks/:id/history` | < 1 sn | 3.8 | 4.8 | 5.4 | 250.8 | ✅ |
| `GET /api/projects/:id/reports/progress` | < 1 sn (TS-RPR-05) | 6 | 14.4 | 22.4 | 134.7 | ✅ |
| `GET /api/projects/:id/reports/range` | < 1 sn (TS-RPR-05) | 6.7 | 12.2 | 13.3 | 134.5 | ✅ |

| İstemci | Hedef | Ölçülen |
|---|---|---|
| Üretim paketi (3 dosya, gzip) | ≤ 2 MB (SRS §4.1) | 115.1 KB (ham 379.1 KB) ✅ |

Sonuç: tüm ölçümler p95 < 1000 ms, en yavaş uç 18,4 ms. Değerler 2 Aralık birleşik denemesinden (≤ 8 ms) biraz yüksek: kapsayıcılar ölçümden hemen önce sıfırdan başlatıldı ve aynı makinede birim/E2E testleri yeni bitmişti. Hedefin %2'sinin altında, risk yok.

## 6. Hata istatistikleri

Kaynak: GitHub Issues, `bug` etiketi ([Test Planı §7](test-plani.md)). Sayım tarihi: **9 Aralık 2026 (`v1.0-rc1`)**

### 6.1 Önem ve duruma göre

| Önem | Açılan | Kapanan | Açık |
|---|---|---|---|
| Kritik | 1 | 1 | 0 |
| Yüksek | 2 | 2 | 0 |
| Orta | 4 | 4 | 0 |
| Düşük | 4 | 4 | 0 |
| **Toplam** | **11** | **11** | **0** |

### 6.2 Hata listesi

| # | Başlık | Önem | Modül | Bulan | Açılış | Kapanış | Süre | Düzelten PR | Regresyon testi |
|---|---|---|---|---|---|---|---|---|---|
| #104 | Ekip Üyesi tüm kullanıcı listesini görebiliyor (RBAC eksik) | Yüksek | Kullanıcılar | Tur #1 | 29 Eki | 30 Eki | 1 gün | #109 | R-ROL-04 |
| #110 | `GET /api/users/:id` ile Ekip Üyesi başkasının e-postasını görüyor | Yüksek | Kullanıcılar | #109 incelemesi | 30 Eki | 1 Kas | 2 gün | #124 | R-ROL-04 |
| #102 | `GET /api/users/:id` büyük sayıda 500 dönüyor | Orta | Kullanıcılar | Tur #1 | 29 Eki | 30 Eki | 1 gün | #108 | API |
| #103 | 1 MB üstü gövde 413 yerine 500 dönüyor | Orta | Altyapı | Tur #1 | 29 Eki | 30 Eki | 1 gün | #108 | R-INF-04 |
| #105 | Dizi gövdede doğrulama mesajı İngilizce | Düşük | Altyapı | Tur #1 | 29 Eki | 30 Eki | 1 gün | #108 | API |
| #146 | Aynı IP'den eşzamanlı **başarılı** girişler giriş kilidini tetikliyor: 5'ten fazla eşzamanlı istekte 429, ardından doğru parola da 15 dk 429 | Orta | Kimlik doğrulama | Performans ölçümü | 23 Kas | 30 Kas | 7 gün | #154 (ara düzeltme) + #158 (IP + e-posta anahtarı) | R-AUTH-08, `rateLimit.api.test.js` |
| #148 | Kenar çubuğunda kullanıcı adı ve rol kontrastı 2,77:1 (WCAG AA 4,5:1) | Düşük | Arayüz | Manuel kontrol (R-M-02) | 25 Kas | 28 Kas | 3 gün | #138 | R-M-02 (manuel) |
| #149 | Dosyalar ekranı başlığı proje adı yerine kimlik gösteriyor | Düşük | Arayüz | Manuel kontrol (R-M-01) | 25 Kas | 28 Kas | 3 gün | #138 | `ProjectFiles.test.tsx`, TS-DSY-01…03 (#147) |
| #164 | Aynı hesaba **eşzamanlı yanlış parolalar** giriş sınırını aşıyor: 100 eşzamanlı yanlış parolanın 100'ü değerlendiriliyor (kaba kuvvet koruması delinebiliyor) | Kritik | Kimlik doğrulama | #158 incelemesi (ölçüm) | 1 Ara | 6 Ara | 5 gün | #166 | R-AUTH-09 (#166) |
| #165 | IP tavanı (50) paylaşılan ağdaki herkesi kilitliyor: 30 kullanıcı × 2 hata → doğru parolalar da 15 dk 429 | Orta | Kimlik doğrulama | #158 incelemesi (ölçüm) | 1 Ara | 6 Ara | 5 gün | #166 | R-AUTH-10 (#166) |
| #171 | Görev geçmişinde proje üyesi olmayan kişi "Kullanıcı #1" görünüyor (demo projesinde Hakan) | Düşük | Arayüz | #167 incelemesi (prova görüntüsü) | 4 Ara | 9 Ara | 5 gün | #182 (ad sunucudan, `changed_by_name`) | R-YRM-04 (`Tasks.test.tsx`, `tasks.api.test.js`) |

**Özet (30 Kas):** 8 hatanın 8'i kapandı. **1 Ara:** #158'in getirdiği iki gerileme (#164 Kritik, #165 Orta) açık. Ortalama kapanma süresi 2,4 gün. 8 hatanın 7'si için otomatik regresyon testi var; #148 (kontrast) manuel kontrolle (R-M-02) izleniyor. Yüksek önemdeki iki hata da
yetki (veri sızıntısı) sınıfında, ikisi de API testleriyle kalıcı olarak korunuyor. En uzun süren #146, ara düzeltme ve tam çözüm olarak iki adımda kapandı. **RC haftası ve kod dondurma (9–14 Ara):** yeni hata bulunmadı; son tam koşuda (`921621f`) 422/422.

### 6.3 Açık hatalar ve kararlar

| # | Önem | Karar (düzelt / ertele / kabul et) | Gerekçe | Karar veren |
|---|---|---|---|---|
| #146 | Orta | Düzeltildi (kapandı) | 29 Kas kararı: önce ara düzeltme (#154, kalıcı 15 dk kilidi kaldırır), sonra tam çözüm. İkisi de 30 Kas'ta develop'a girdi: #158 sayacı IP + e-posta anahtarıyla tutuyor ve yalnız 401 yanıtlarını sayıyor, böylece aynı ağdan eşzamanlı doğru girişler birbirini etkilemiyor | Hakan (29 Kas karar, 30 Kas kapanış) |
| #164 | Kritik | Düzeltildi (6 Ara) | #166; inceleme Mustafa (yerelde doğruladı). R-AUTH-09 ile korunuyor | Hakan (karar) · Mustafa (inceleme) |
| #165 | Orta | Düzeltildi (6 Ara) | #166: varsayılan IP tavanı 500. R-AUTH-10 ile korunuyor | Mustafa (inceleme) |

30 Kasım'da açık hata kalmamıştı. 1 Aralık'ta #158'den gelen iki gerileme açıldı, 6 Aralık'ta kapandı. #171 (Düşük) 9 Aralık'ta #182 ile kapandı. **`v1.0-rc1`'de açık hata yok.**

### 6.4 Süreç bulguları (hata dışı)

| Bulgu | Etki | Önlem |
|---|---|---|
| PR dalı eski develop'a dayanınca onaylar "merge-base changed" ile düşüyordu | M3 zinciri 1 gün gecikti | "Update branch" açıldı (22 Kasım). PR sahibi dalını güncelliyor, sonra başkası onaylıyor |
| #137'deki kılavuz, var olmayan bir uç noktayı anlatıyordu | Belge hatası, kodda değil | İncelemede yakalandı, 2abb86a ile düzeltildi |
| Arayüz metnini değiştiren #138 E2E testini güncellemedi; develop CI şans eseri yeşil kaldı | Dosyalar testleri zamanlamaya bağlı hale geldi (§3.3) | Arayüz metni değişen PR'ların incelemesinde E2E de yerelde koşulacak (#138 incelemesinde yapılmamıştı) |
| Rapor PR'ları (#150, #151) yazılmış ve onaylanmış, ama freeze günü develop'a girmemiş | Rapor modülü CI'da koşulamadı | 30 Kas'ta proje yöneticisi onay ve birleştirmeleri sırayla yaptı (8 PR). Kural: onaylı PR'ın sahibi aynı gün birleştirir, sahibi yoksa PY birleştirir |
| Onaylar tek kişide (Utku) birikti | İnceleme kuyruğu bir gün bekledi | Doküman PR'larını PY, kod PR'larını test sorumlusu onaylıyor; test sorumlusunun kendi PR'larını PY onaylıyor |
| #158 incelemesi (bulgu: #164, #165) taslakta kaldı, PR inceleme yorumu olmadan birleşti | Kritik bir gerileme develop'a girdi, 30 Kas raporunda "açık hata 0" yazıldı | İnceleme bulgusu taslakta bekletilmez, aynı gün PR'a yazılır. Güvenlik değişikliklerinde ölçüm sonucu PR'a eklenmeden onay verilmez |
| ⏳ | | |

## 7. Bilinen sınırlamalar ve riskler

| Konu | Açıklama |
|---|---|
| Tarayıcı | E2E yalnız Chromium'da koşuyor; Firefox manuel (R-M-01, #69) |
| Üye yönetimi arayüzü | 14 Ara: üye ekleme ekranı #185 ile geldi (E2E ✅); manuel D2 tekrarı #181'de |
| Performans | Yük/stres testi kapsam dışı; yalnız tek kullanıcılı yanıt süresi |
| İstemci kapsamı | CI'da ölçülmüyor, yerel ölçüm |
| Rapor gün sınırı | Rapor sorguları günü VT saat dilimiyle (UTC) hesaplıyor; Türkiye saatiyle 00:00–03:00 arasında oluşturulan görev önceki güne düşüyor. Sunumu etkilemez, RC sonrası kart önerildi (#150 incelemesi) |
| ⏳ | |

## 8. Ekler

- **Son tam koşu (kod dondurma, `921621f`):** CI https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819583 · Staging https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819791
- CI çalışması (RC, `1092e34`): https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793503
- Playwright raporu artefaktı: aynı çalışmanın `playwright-report` artefaktı (yalnız başarısızlıkta yüklenir; bu koşuda hata yok)
- Kapsam artefaktı: `coverage-server` (https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793503) · Staging/geri yükleme logu: `staging-prova-log` (https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/47647793509)
- Performans ham çıktısı: §5.2 tabloları (betik çıktısı birebir; ham JSON yerelde, `PERF_OUT`)
