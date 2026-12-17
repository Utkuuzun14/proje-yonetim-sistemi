# Regresyon Test Listesi

| | |
|---|---|
| Kart | #53 · Sprint 4 ("Regresyon test listesi") |
| Sorumlu | Utku Uzun |
| Güncelleme | Her sprint sonunda; yeni özellik birleşince satır eklenir, hata düzeltilince ilgili senaryo eklenir |
| Kullanım | Sürüm adayı (RC, H8) ve sunum öncesi **tam liste**; her PR'da **otomatik** olanlar CI'da kendiliğinden koşar |

**Seviye:** `API` Jest + Supertest (`server/tests`) · `E2E` Playwright (`e2e/tests`) · `SMK` compose smoke (`scripts/compose-smoke.mjs`) · `M` manuel
**Öncelik:** **Y** her sürümde koşulur · O RC'de koşulur · D zaman kalırsa

## 1. Altyapı ve kurulum

| ID | Senaryo | Seviye | Öncelik | Otomatik? | Kaynak |
|---|---|---|---|---|---|
| R-INF-01 | `docker compose up --build` VT + API + arayüzü kaldırır, sağlık kontrolleri geçer | SMK | Y | ✅ CI | #93, #98 |
| R-INF-02 | Arayüz `/api`'yi aynı origin üzerinden nginx ile backend'e iletir; SPA adresleri yenilenebilir | SMK | Y | ✅ CI | #93 |
| R-INF-03 | Swagger `/api/docs` açılıyor, `openapi.json` geçerli | API | O | ✅ CI | #91 |
| R-INF-04 | 1 MB üstü gövde → 413 | API | O | ✅ CI | #103 |

## 2. Kimlik doğrulama (US-01)

| ID | Senaryo | Seviye | Öncelik | Otomatik? | Kaynak |
|---|---|---|---|---|---|
| R-AUTH-01 | Geçerli kayıt → çalışma alanı, varsayılan rol Ekip Üyesi | API + E2E | Y | ✅ CI | TS-AUTH-01 |
| R-AUTH-02 | Zayıf parola (büyük/küçük/rakam/özel eksik) reddedilir | API + E2E | Y | ✅ CI | TS-AUTH-09 |
| R-AUTH-03 | Doğru giriş; yenilemede oturum korunur | API + E2E | Y | ✅ CI | TS-AUTH-04 |
| R-AUTH-04 | Yanlış parola / olmayan kullanıcı → aynı genel mesaj | API + E2E | Y | ✅ CI | TS-AUTH-05 |
| R-AUTH-05 | Bozuk / süresi dolmuş token → giriş ekranı | API + E2E | Y | ✅ CI | TS-AUTH-07 |
| R-AUTH-06 | Çıkıştan sonra korumalı sayfa açılmaz | E2E | Y | ✅ CI | TS-AUTH-08 |
| R-AUTH-07 | 5 hatalı girişten sonra 429; **nginx arkasında farklı istemciler birbirini kilitlemez** | API + SMK | Y | ✅ CI | TS-AUTH-10, #93 |
| R-AUTH-08 | Aynı IP'den eşzamanlı **doğru** girişler kalıcı kilit oluşturmaz: 10 eşzamanlı girişten sonra tek doğru giriş 200; 5 hatalı giriş sonrası kilit sürer | API + M | Y | ✅ CI (#154, #158) | #146 |
| R-AUTH-09 | Tek hesaba eşzamanlı yanlış parolalar sınırı aşamaz: 20 eşzamanlı yanlış parola → en fazla 5 × 401, kalanı 429 | API | Y | ✅ CI (#166) | #164 |
| R-AUTH-10 | Paylaşılan IP'de toplu kilit yok: aynı IP'den 30 kullanıcı × 2 hata → doğru girişler 200 | API | Y | ✅ CI (#166) | #165 |

## 3. Roller ve yetki (US-02)

| ID | Senaryo | Seviye | Öncelik | Otomatik? | Kaynak |
|---|---|---|---|---|---|
| R-ROL-01 | Ekip Üyesi proje oluşturamaz / düzenleyemez / silemez / üye ekleyemez → 403 | API + SMK | Y | ✅ CI | TS-ROL-01/02, #101 |
| R-ROL-02 | Üye olmayan projeyi listede görmez, adresle açamaz (404, veri sızmaz) | API + E2E | Y | ✅ CI | TS-ROL-04 |
| R-ROL-03 | Arayüz yönetim düğmelerini role göre gizler | E2E | Y | ✅ CI | TS-ROL-05 |
| R-ROL-04 | Ekip Üyesi kullanıcı listesini ve **başkasının detayını** göremez (403) | API | Y | ✅ CI | #104, #110 |
| R-ROL-05 | Yönetici kullanıcı ekler, rol atar; yeni yetki eski token'la hemen geçerli | API | Y | ✅ CI | #109 |
| R-ROL-06 | Yönetici kendi rolünü düşüremez | API | O | ✅ CI | #109 |

## 4. Projeler ve üyelik (US-03)

| ID | Senaryo | Seviye | Öncelik | Otomatik? | Kaynak |
|---|---|---|---|---|---|
| R-PRJ-01 | Yönetici proje oluşturur, kalıcıdır | API + E2E | Y | ✅ CI | TS-PRJ-01 |
| R-PRJ-02 | Bitiş < başlangıç → 400 (API, VT kısıtı ve form) | API + E2E | Y | ✅ CI | TS-PRJ-02, #107 |
| R-PRJ-03 | Üye ekle → görür; tekrar ekleme 409; çıkar → artık göremez | API + SMK | Y | ✅ CI | TS-PRJ-03 |
| R-PRJ-04 | Proje silinince görevleri de silinir | API | O | ✅ CI | TS-PRJ-04 |

## 5. Görevler, Kanban ve yorumlar (US-04/05/06/09) — Sprint 4

| ID | Senaryo | Seviye | Öncelik | Otomatik? | Kaynak |
|---|---|---|---|---|---|
| R-GRV-01 | Görev oluşturma, atama, doğrulama (başlık en fazla 150 karakter, tür Task/Bug/Feature, durum, öncelik, tarih, proje üyesi) | API | Y | ✅ CI (#131) | TS-GRV-01/02/04, Karar 11, 13 |
| R-GRV-02 | Durum değişimi `task_status_history`'ye kim/eski/yeni yazar; geçersiz durumda değişmez | API | Y | ✅ CI (#131) | TS-GRV-03/05 |
| R-GRV-03 | Filtreler: durum, kişi, tarih aralığı | API | O | ✅ CI (#131) | #51 |
| R-GRV-04 | Ekip Üyesi görev silemez; silmede yorum + geçmiş kaskad | API | Y | ✅ CI (#131) | #51 |
| R-GRV-05 | Ekip Üyesi üyesi olduğu projede görev oluşturur; üye olmadığı projede oluşturamaz | API | Y | ✅ CI (#131) | Karar 9 |
| R-GRV-06 | Ekip Üyesi başkasına atayamaz, yalnız kendi görevini düzenler; durumu herkes değiştirir | API | Y | ✅ CI (#131) | TS-ROL-03, Karar 10 |
| R-GRV-07 | `GET /api/tasks/:id/history` kronolojik kim/eski/yeni döner; üye olmayan göremez | API | Y | ✅ CI (#131) | US-05, Karar 12 |
| R-KNB-01 | Kanban'da sürükle-bırak; yenilemede kalıcı | E2E | Y | ✅ CI (#128) | TS-KNB-01 |
| R-KNB-02 | Sunucu hatasında kart eski sütuna döner | E2E | O | ✅ CI (#128) | TS-KNB-02 |
| R-YRM-01 | Yorum ekleme; yazar sunucuda belirlenir; kronolojik | API | Y | ✅ CI (#131) | TS-YRM-01 |
| R-YRM-02 | Boş yorum 400; üye olmayan yorum yazamaz/okuyamaz | API | Y | ✅ CI (#131) | TS-YRM-02 |
| R-YRM-03 | Script içeren açıklama/yorum arayüzde çalışmaz | E2E + M | Y | ✅ CI (#140) | TS-GRV-09 |
| R-YRM-04 | Durum geçmişinde değiştiren kişinin adı görünür (üye olmayan Yönetici, projeden çıkarılan kişi dahil); silinmiş kullanıcı "Silinmiş kullanıcı" | API + bileşen | D | ✅ CI (#182) | #171 |

## 6. Sonraki sprintler (yer tutucu)

| Alan | Sprint | Senaryolar | Kart |
|---|---|---|---|
| Takvim / Gantt | 5 | TS-TKV-01…03, TS-GNT-01 — bileşen testleri ✅ CI (`Timeline.test.tsx`, #129); E2E ✅ CI (`timeline.spec.js`, #140) | #57, #58 |
| Dosyalar | 5 | TS-DSY-01…04 (tür, boyut, bayt imzası, yetkisiz indirme) — API ✅ CI (`files.api.test.js`, #132); E2E ✅ CI (`files.spec.js`, #140) | #58, #59, #60 |
| Raporlar | 6 | R-01…R-07 (#143 kabul planı, sabit veri seti) — API doğruluk testleri (`reports.api.test.js`) #150 üzerinde 24/24; E2E `reports.spec.js` (R-01/03/04/05 + yetki, `test/rapor-e2e`) #150 + #151 ile yerelde 4/4. İkisi develop'a girince CI'da koşar | #64, #65, #66, #67 |

## 7. Manuel kontroller (RC ve sunum öncesi)

| ID | Kontrol | Not |
|---|---|---|
| R-M-01 | Görsel tutarlılık, responsive (1366, 1920, tablet 768) | Chrome + Firefox |
| R-M-02 | Klavye ile gezinme, odak görünürlüğü, renk kontrastı | axe-core otomatik kontrolü kontrastı kapsamaz |
| R-M-03 | Boş / yükleniyor / hata durumları | Her ekran için |
| R-M-04 | Sunum senaryosu (#113 MVP demo taslağı) baştan sona | Sunum sabahı smoke |

**Özet (20 Kasım):** Manuel 4 kontrol dışındaki 33 senaryonun 32'si otomatik. 21'i develop'ta her PR'da CI'da koşuyor, 11'i #131, #128 ve #132 birleşince CI'a giriyor (yerel entegrasyonda hepsi geçti). Kalan R-YRM-03 (script içeren açıklama/yorum) #67'deki regresyon E2E setinde eklenecek.
