# Rapor ekranları kabul testi (UAT) ve final sunum kurgusu

**Güncelleme Tarihi:** 5 Aralık 2026 · **Kart:** #62 · **Sprint:** Sprint 6–7 (Canlı UAT Kapanışı)  
**Test ve Sunum Sorumlusu:** Abdulkahhar Türkoğlu (Ürün Sahibi / Müşteri Temsilcisi)  
**Değerlendirilen Sürüm ve Ortam:** `develop` (`c9644b1`) · PostgreSQL 16 (`init.sql` (001) + `002`–`004` migration + `seed.sql` + `database/demo-veri.sql` `#159`) · Express REST API (`:5000`) · React üretim derlemesi (`:3000`)  
**İlgili Bağımlılıklar:** `#65` (PR `#150` Raporlama API — birleşti), `#66` (PR `#153` Raporlama SQL & İndeksler — birleşti), `#64` (PR `#151` Raporlama Arayüzü — birleşti), `#67` (PR `#144`/`#160` Rapor Doğruluk & E2E Testleri — birleşti), `#159` (Demo Veri Betiği — birleşti)  
**UAT Kararı:** **KABUL EDİLDİ (ONAYLANDI)** — 5 Aralık 2026 canlı kabul koşusunda `R-01` – `R-07` senaryolarının tamamı (**7/7**) ve API/UI doğrulamaları sıfır hatayla geçti.

---

## 1. Güncel Takvim ve Kapsam Sınırları (14 Kasım Kararı)

### Güncel Teslim Takvimi
* **23 – 29 Kasım 2026:** Raporlama ve Analiz Haftası (Sprint 6 — `#61`..`#67`)
* **29 Kasım 2026 Pazar:** **M4 — Özellik Dondurma (Feature Freeze)** (Tüm Must özelliklerin `develop` üzerinde tamamlanması)
* **3 Aralık 2026 Perşembe:** **M5 — Sürüm Adayı (Release Candidate / RC `v1.0-rc1`) & Uçtan Uca UAT (`#69`)**
* **7 Aralık 2026 Pazartesi:** **M6 — Final Teslim (`v1.0`) ve Müşteri Sunumu**

### Raporlama Kapsamı (Sadece 3 Temel Rapor Türü)
14 Kasım ekip kararı uyarınca raporlama modülü müşteriye doğrudan karar desteği sağlayan **3 temel rapor türü** ile sınırlandırılmıştır:
1. **Proje İlerleme Yüzdesi Raporu:** Seçili projedeki toplam görev sayısı, durum dağılımı (`To Do`, `In Progress`, `Done`), geciken görev sayısı ve tamamlanma yüzdesi (`Done / Toplam * 100`).
2. **Kişi Bazlı Tamamlama Raporu:** Proje üyelerinin her birine atanan toplam görev, tamamlanan (`Done`), devam eden (`In Progress`), yapılacak (`To Do`) ve son tarihi geçmiş bitmemiş (`Geciken`) görev sayıları ile tamamlanma oranı. *(Not: Görev sayıları iş yükü dengeleme verisidir; personel performans puanı olarak sunulmaz.)*
3. **Tarih Aralıklı İlerleme Raporu:** Kullanıcının seçtiği başlangıç ve bitiş tarihleri (`from` – `to`, kapsayıcı sınırlar) arasında `task_status_history` ve görev kayıtlarına göre oluşturulan/tamamlanan görev özeti.

> **Kapsam Dışı (Dönem Sonrasına Bırakılanlar):**
> * Günlük, haftalık ve aylık olarak ayrıştırılmış karmaşık periyodik trend/burndown grafikleri,
> * Gantt şeması üzerinden sürükle-bırak tarih düzenleme ve milestone yönetimi,
> * PDF/CSV dışa aktarımında gelişmiş şablonlama (temel görünüm dışında kalanlar).

---

## 2. Sabit Kabul Veri Seti ve UAT Koşu Tablosu (`R-01` – `R-07`)

### Hesabı Belli Kabul Veri Seti ("Etkinlik Sitesi" Projesi — `database/demo-veri.sql`)
* **Toplam Görev:** `10` görev $\rightarrow$ `4 Done`, `3 In Progress`, `3 To Do` $\rightarrow$ **Proje İlerleme Yüzdesi: `%40`**.
* **Üye 1 (Utku Uzun):** `5` atanan görev $\rightarrow$ `2 Done`, `2 In Progress`, `1 To Do`. Bitmemiş görevlerden `2` tanesinin bitiş tarihi geçmiş $\rightarrow$ **`2 Geciken`** (`%40` tamamlama).
* **Üye 2 (Buğra Durmuş):** `5` atanan görev $\rightarrow$ `2 Done`, `1 In Progress`, `2 To Do`. Bitmemiş görevlerden `1` tanesinin bitiş tarihi geçmiş $\rightarrow$ **`1 Geciken`** (`%40` tamamlama).
* **Proje Dışı Üye (Ümit Efe Özkaleli):** Projeye üye değildir (RBAC `R-07` doğrulaması için).
* **Kural:** Durumu `Done` olan bir görevin bitiş tarihi geçmiş olsa dahi **geciken** sayısına dahil edilmez. Proje toplam geciken görev sayısı **`3`** olmalıdır.

### Rapor Kabul Testi (UAT) Canlı Koşu Sonuçları (5 Aralık 2026 · `c9644b1`)

| Kod | Rapor Türü / Kapsam | Test Adımları | Beklenen / Kabul Kanıtı | Canlı UAT Sonucu (5 Aralık 2026) |
| :--- | :--- | :--- | :--- | :--- |
| **R-01** | **1. Proje İlerleme Yüzdesi** | 10 görevlik `"Etkinlik Sitesi"` projesinin rapor ekranını aç (`GET /api/projects/:id/reports/progress`) | İlerleme **`%40`**, durum dağılımı **`4 Done / 3 In Progress / 3 To Do`**, toplam **`10`**, geciken **`3`** olarak görünür | **GEÇTİ** — API (`200 OK`, **`7.6 ms`**) ve `/uygulama/projeler/3/raporlar` ekranında `%40` (`progressbar=40`), `10` toplam, `3 To Do / 3 In Progress / 4 Done`, `3` geciken birebir doğrulandı. |
| **R-02** | **1. Proje İlerleme Yüzdesi (Sınır Durum)** | Hiç görevi olmayan (`0` görevli) yeni bir projenin rapor ekranını aç | Tamamlanma **`%0`** ve anlaşılır boş durum mesajı görünür; arayüzde veya API'de `NaN`, `null%` ya da `Infinity` hatası oluşmaz | **GEÇTİ** — 0 görevli geçici projede `%0` ve *"Henüz görev yok. Görev eklendikçe rapor burada görünecek."* mesajı doğrulandı; `NaN`/`Infinity`/`null%` oluşmadı. |
| **R-03** | **2. Kişi Bazlı Tamamlama** | Aynı projede Kişi Bazlı Tamamlama tablosunu aç | Utku için **`5 atanan / 2 biten / 2 geciken (%40)`**; Buğra için **`5 atanan / 2 biten / 1 geciken (%40)`** değerleri doğru listelenir | **GEÇTİ** — Tabloda **Utku Uzun** (`5 / 1 / 2 / 2 / 2 / %40`) ve **Buğra Durmuş** (`5 / 2 / 1 / 2 / 1 / %40`) satırları eksiksiz doğrulandı. |
| **R-04** | **2. Kişi Bazlı Tamamlama (Atanmamış & Tamamlanmış)** | `assignee_id = null` görev ekle ve tarihi geçmiş bir görevi `Done` yap | Atanmamış görev kişi satırlarını bozmaz (`Atanmamış` alanında açıkça gösterilir); `Done` yapılan iş geciken sayısından düşer | **GEÇTİ** — Atanmamış görev (`unassigned=1`) kişi satırlarını bozmadı; tarihi geçmiş görev `Done` yapılıp *"Raporları yenile"* tıklandığında geciken `1 → 0` düştü ve oran `%0 → %50` güncellendi. |
| **R-05** | **3. Tarih Aralıklı İlerleme** | Başlangıç (`from`) ve bitiş (`to`) tarihi seçerek tarih aralıklı raporu sorgula | Seçilen tarih sınırları (iki uç dahil) içindeki oluşturulan/tamamlanan görev sayıları `task_status_history` ile tutarlı döner | **GEÇTİ** — Son 7 gün (`2026-11-27 – 2026-12-04`) sorgusu API'de **`9.9 ms`** sürede döndü; `Tamamlanan görev = 3`, `Oluşturulan görev = 3` olarak doğrulandı (`reports.spec.js` dahil). |
| **R-06** | **3. Tarih Aralıklı İlerleme (Doğrulama)** | Ters tarih aralığı (`to < from`) veya geçersiz tarih formatı gir | İstemci ve API `400 Bad Request` ile anlamlı doğrulama uyarısı verir; ekran çökmez ve önceki geçerli rapor verisi korunur | **GEÇTİ** — `2026-12-31 – 2026-12-01` girişinde istemci API'ye gitmeden uyarı verdi, önceki geçerli sonuç (`3`) korundu; doğrudan API çağrısı `400 Bad Request` döndü. |
| **R-07** | **Yetki ve Veri İzolasyonu (RBAC)** | Proje üyesi olmayan kullanıcı (`umitefe@sektech.com`) başka projenin rapor URL'sini veya API uç noktasını çağırır | Veri sızıntısı olmaz; API `403`/`404` döner ve arayüzde erişim engeli uyarısı gösterilir | **GEÇTİ** — Ümit Efe için hem `/reports/progress` hem `/reports/range` API'leri `404` döndü; UI'da *"Proje bulunamadı veya raporlarına erişim iznin yok."* uyarısı göründü, tablo/veri sızmadı. |

---

## 3. Final Müşteri Sunumu Kurgusu Taslağı (`Problem → Çözüm → Canlı Demo`)

**Toplam Süre:** 10 Dakika · **Hedef:** Teknik terim listesi yerine müşterinin iş problemini çalışan yazılım ve ölçülebilir raporlarla nasıl çözdüğümüzü göstermek.

| Bölüm & Süre | Başlık | Ekran / Materyal | Anlatıcı / Rol | Ana Mesaj ve İçerik |
| :--- | :--- | :--- | :--- | :--- |
| **00:00 – 01:30** *(1,5 dk)* | **1. Problem Tanımı** | Sunum Giriş / "Etkinlik Sitesi" Senaryo Özeti | **Abdulkahhar Türkoğlu** *(Ürün Sahibi / Müşteri Temsilcisi)* | *“Ekip içinde hangi işin kimde olduğu, ne zaman biteceği ve hangi dokümanın güncel olduğu farklı mesajlaşma kanallarında kayboluyordu; durum toplantıları bilgi toplama mesaisine dönüşüyordu.”* |
| **01:30 – 02:30** *(1 dk)* | **2. Çözüm ve Mimari Yaklaşım** | Sistem Özeti & Rol Matrisi (`Yönetici` / `Ekip Üyesi`) | **Hakan Koço** *(Proje Yöneticisi)* | Rol tabanlı proje izolasyonu, atomik durum geçmişine sahip Kanban panosu, salt okunur zaman çizelgesi (Takvim/Gantt), güvenli dosya paylaşımı ve 3 temel karar raporundan oluşan entegre çözüm. |
| **02:30 – 06:30** *(4 dk)* | **3. Canlı Demo (Bölüm A: Operasyonel Akış — `v0.5`)** | Canlı Sistem (`Proje → Kanban → Yorum/Geçmiş → Takvim/Gantt → Dosya`) | **Ümit Efe Özkaleli & Mustafa Şahin** *(FE / BE Gösterimi)* | Yönetici ve Ekip Üyesi oturumlarında uçtan uca görev açma, Kanban'da durum taşıma, geçmiş kaydı, takvim/Gantt kontrolü ve 10 MB/MIME korumalı dosya paylaşımı. |
| **06:30 – 08:30** *(2 dk)* | **4. Canlı Demo (Bölüm B: Raporlama & Karar Desteği — `Sprint 6`)** | Canlı Sistem (`Raporlar: Proje İlerlemesi, Kişi Bazlı, Tarih Aralıklı`) | **Abdulkahhar Türkoğlu & Buğra Durmuş** | *“10 işin 4'ü tamamlandı (%40), 3 iş gecikti.”* Kişi bazlı iş yükü dağılımını ve seçilen tarih aralığındaki ilerlemeyi göstererek yöneticinin darboğazı nasıl tespit ettiğini vurgulama. |
| **08:30 – 10:00** *(1,5 dk)* | **5. Kalite Kanıtları, Kapsam ve Kapanış** | CI / Test Kapsamı (`%90+`), Staging & UAT Onay Özeti | **Utku Uzun & Mert Yanık** *(QA & Dokümantasyon)* | Otomatik birim/API/E2E test ağı (`263` API + `104` istemci + `24` E2E), staging/33 sn geri yükleme provası, bilinçli kapsam kararları (Karar 14) ve soru-cevap. |

---

## 4. Uçtan Uca Final Demo Senaryosu (`v0.5` Mevcut Akışlar + Yeni 3 Rapor Ekranı)

Final demoda sunucu üzerinde `database/demo-veri.sql` ile yüklenmiş **"Etkinlik Sitesi"** projesi (rapor rakamlarını bozmamak için operasyonel ekleme ayrı bir projede veya rapor gösteriminden sonra yapılır) ve iki ayrı tarayıcı penceresi (**Pencere 1 — Yönetici:** `hakan@sektech.com`, **Pencere 2 — Ekip Üyesi:** `utku@sektech.com`, ayrıca yetkisiz kontrol için **Proje Dışı Üye:** `umitefe@sektech.com`) kullanılır. Ayrıntılı adım adım demo akışı ve müşteri/jüri Q&A rehberi [69-uctan-uca-uat-ve-demo-v1.md](./69-uctan-uca-uat-ve-demo-v1.md) belgesinde yer alır.

---

## 5. Çıkış Kapısı (Definition of Done) — Kapanış Onayı
* [x] 14 Kasım kapsam kararına uygun 3 rapor türü için `R-01` – `R-07` kabul testi planı ve sabit doğrulama veri seti hazırlandı.
* [x] `Problem → Çözüm → Canlı Demo` akışına sahip 10 dakikalık final müşteri sunumu kurgusu ve konuşmacı dağılımı oluşturuldu.
* [x] `v0.5` modülleriyle yeni 3 rapor ekranını birleştiren uçtan uca final demo senaryosu yazıldı.
* [x] `#64`, `#65`, `#66` ve `#159` PR'ları `develop` (`c9644b1`) dalına birleştikten sonra `R-01` – `R-07` canlı ortamda koşuldu ve **7/7** başarılı sonuçla Ürün Sahibi (Abdulkahhar Türkoğlu) tarafından **5 Aralık 2026** tarihinde onaylandı.
