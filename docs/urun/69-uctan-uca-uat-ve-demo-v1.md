# Uçtan Uca UAT Onayı ve Demo Senaryosu v1

**Tarih:** 9 Aralık 2026 (ilk canlı koşu: 5 Aralık 2026; Firefox R-M-01…04 ve `#166` güncellemesi: 9 Aralık 2026) · **Kart:** #69 / #181 · **Kilometre Taşı:** M5 (Sürüm Adayı / RC) & M6 (Final Teslim)  
**Test ve Onay Sorumlusu:** Abdulkahhar Türkoğlu (Ürün Sahibi / Müşteri Temsilcisi)  
**Değerlendirilen Sürüm (Commit):** `develop` `55cdef0` (`#150`, `#151`, `#152`, `#153`, `#158`, `#159`, `#160`, `#161`, `#162`, `#163`, `#166` [`1092e34`], `#167`, `#177` dahil)  
**Test Ortamı:** Temiz PostgreSQL 16 (`init.sql` (001) + `002`–`004` migration + `seed.sql` + `database/demo-veri.sql` `#159`), Express REST API (`http://localhost:5000`), React üretim derlemesi & reverse proxy (`http://localhost:3000`).  
**UAT Kararı:** **TAM ONAYLANDI (Chromium + Firefox `142.0.1` + API + E2E — Tüm Must Kriterleri Geçti; Kritik/Yüksek/Orta Açık Hata: 0)**

---

## 1. Uçtan Uca UAT Onayı

### 1.1 Demo Verisi (`#159`) ve Performans Doğrulaması
Temiz veritabanı kurulumu üzerine `database/demo-veri.sql` çalıştırıldığında **"Etkinlik Sitesi"** (`id = 3`) demo projesi otomatik olarak oluşturulmuş ve canlı API üzerinden aşağıdaki değerler birebir doğrulanmıştır (`c9644b1` ve güncel `55cdef0` üzerinde tekrar teyit edilmiştir):

| Kontrol | Beklenen (`#62` / `#159`) | Canlı Ölçüm (`c9644b1` / `55cdef0`) | Durum |
| :--- | :--- | :--- | :---: |
| Toplam görev & durum dağılımı | `10` görev (`4 Done / 3 In Progress / 3 To Do`) | `10` görev (`4 Done / 3 In Progress / 3 To Do`) | ✅ |
| Proje ilerleme yüzdesi | **`%40`** | **`%40`** | ✅ |
| Geciken görev sayısı (`Done` hariç) | **`3`** (`Done` geçmiş tarihli 2 iş hariç) | **`3`** (`unassigned = 0`) | ✅ |
| Kişi bazlı dağılım — Utku Uzun | `5` atanan (`1 To Do / 2 In Progress / 2 Done`), `2` geciken, `%40` | `5 / 1 / 2 / 2 / 2 / %40` | ✅ |
| Kişi bazlı dağılım — Buğra Durmuş | `5` atanan (`2 To Do / 1 In Progress / 2 Done`), `1` geciken, `%40` | `5 / 2 / 1 / 2 / 1 / %40` | ✅ |
| Son 7 gün tarih aralığı (`task_status_history`) | `3` tamamlanan görev | `3` tamamlanan, `3` oluşturulan (`2026-11-27 – 2026-12-04`) | ✅ |
| Rapor API yanıt süresi (SRS `< 1 sn`) | `< 1000 ms` (hedef `< 10 ms`) | `progress`: **`7.6 ms`**, `range`: **`9.9 ms`** (soğuk başlangıç `44.6 ms`) | ✅ |

### 1.2 Modül Bazlı Uçtan Uca Kabul Tablosu ve Otomatik Test Kanıtları
Güncel `develop` (`55cdef0`, `#161` ve `#166` dahil) üzerinde koşulan tüm otomatik test katmanları:
* **Sunucu Birim & API Entegrasyon Testleri (`npm --prefix server test`):** `18/18` test paketi, **`289` geçen test** (`7 todo`, `0` hata — `stabilizasyon.api.test.js`, `openapi.test.js` ve `#166` eşzamanlı giriş sınırı testleri dahil).
* **İstemci Birim & Bileşen Testleri (`npm --prefix client test` + `vite build`):** `11/11` test dosyası, **`104` geçen test** (`0` hata, üretim derlemesi başarılı).
* **Playwright Uçtan Uca (E2E) Regresyon Seti (`npm --prefix e2e test`):** **`24/24` geçen senaryo** (`auth`, `projects`, `kanban`, `task-detail`, `timeline`, `files`, `reports`).

| Modül | Doğrulanan Uçtan Uca Kapsam | İlgili Kanıt / Testler | Sonuç |
| :--- | :--- | :--- | :---: |
| **Kimlik & Oturum (Modül 1)** | Kayıt, giriş, parola kuralı, yenilemede oturum kalıcılığı, çıkış sonrası koruma, geçersiz token yönlendirmesi, eşzamanlı istekleri de sayan IP+e-posta giriş sınırlayıcı (`429`, IP tavanı `500`, `#166`) | `auth.spec.js` (5/5), `auth.api.test.js`, `rateLimit.api.test.js`, `stabilizasyon.api.test.js` | ✅ Geçti |
| **Rol & Proje Yönetimi (Modül 2)** | Yönetici proje CRUD & tarih doğrulaması; Ekip Üyesi yönetim düğmelerini görmez; proje dışı üye URL ve API'de `404` alır | `projects.spec.js` (4/4), `projects.rbac.api.test.js` | ✅ Geçti |
| **Görev, Kanban, Yorum & Geçmiş** | Görev oluşturma/atama, 3 sütun sürükle-bırak + klavye seçici, F5 ve ikinci oturum kalıcılığı, 500 hatasında rollback, atomik `task_status_history`, yorum + XSS düz metin koruması | `kanban.spec.js` (2/2), `task-detail.spec.js` (2/2), `tasks.api.test.js` | ✅ Geçti |
| **Takvim & Salt Okunur Gantt (Modül 3)** | Aylık takvim, ay geçişi, tek tarihli görev yerleşimi, arama filtresi, salt okunur Gantt (0 form alanı, metin etiketleri), tarihsiz görev listesi | `timeline.spec.js` (3/3), `Timeline.test.tsx` (15/15) | ✅ Geçti |
| **Dosya Paylaşımı & Güvenlik (Modül 4)** | PDF yükleme/göreve bağlama/filtreleme/blob indirme, `10 MB ± 1 bayt` sınırı (`201`/`413`), `.exe` ve sahte MIME reddi (`400`), proje dışı `403`/`404`, `storage_path` gizliliği | `files.spec.js` (4/4), `files.api.test.js`, `files.task.api.test.js` | ✅ Geçti |
| **3 Temel Rapor Ekranı (Modül 5)** | Proje ilerleme yüzdesi (`R-01`/`R-02`), kişi bazlı tamamlama (`R-03`/`R-04`), tarih aralıklı ilerleme (`R-05`/`R-06`), RBAC izolasyonu (`R-07`) | `reports.spec.js` (4/4), `reports.api.test.js`, `62-rapor-kabul-ve-sunum-kurgusu.md` (7/7) | ✅ Geçti |

### 1.3 Manuel Kontrol Listesi (`#145` — `manuel-kontrol-listesi.md` A–D) ve Firefox (`142.0.1`) Sonuçları
Utku Uzun'un `#145` (`docs/test/manuel-kontrol-listesi.md`) listesindeki **A–D** maddeleri hem Chromium (5 Aralık 2026 · `c9644b1`) hem de **Firefox `142.0.1`** (Playwright build `v1495`, 9 Aralık 2026 · `55cdef0`) üzerinde canlı olarak denetlenmiştir:

| Bölüm | Kontrol Kapsamı | Chromium Canlı Sonucu (5 Aralık 2026) | Firefox `142.0.1` Canlı Sonucu (9 Aralık 2026 · `55cdef0`) |
| :--- | :--- | :--- | :--- |
| **A (R-M-01)** | **Görünüm (A1–A6 + Raporlar):** `1366×768`, `1920×1080`, `768×1024` çözünürlüklerinde Giriş, Projeler, Kanban, Takvim/Gantt, Dosyalar, Görev Detay Modalı ve Raporlar | ✅ **GEÇTİ** — Üç çözünürlükte de yatay taşma (`scrollWidth <= innerWidth`) tespit edilmedi; tüm kartlar, sütunlar ve tablolar okunur. | ✅ **GEÇTİ** — **A1–A6 ve Raporlar** `1366×768`, `1920×1080` ve `768×1024` genişliklerinde sıfır yatay taşma ile doğrulandı; görev detay modalı açılıp kapanıyor ve yorum alanı görünür. |
| **B (R-M-02)** | **Klavye Erişilebilirliği (B1–B6):** `Tab` ile giriş, ilk `Tab` → *"İçeriğe geç"*, belirgin odak çerçevesi, Kanban durum seçici, görev detayı `Enter`/`Esc` odak dönüşü, Takvim ay geçişi | ✅ **GEÇTİ** — B1–B6 tamamı klavye ile doğrulandı; `Esc` sonrası odak tetikleyici görev kartına geri dönüyor. | ✅ **GEÇTİ** — **B1–B6** tamamı `1366×768` genişlikte fareye dokunmadan doğrulandı (`outline: solid 3px` odak çerçevesi, Kanban `ArrowDown` + yenileme kalıcılığı, `Enter`/`Esc` karta odak dönüşü, Takvim ay geçişi). |
| **C (R-M-03)** | **Boş ve Hata Durumları (C1–C3):** 0 görevli projede Kanban/Takvim/Dosyalar/Raporlar boş mesajları (`C1`); API kesintisinde hata + *"Tekrar dene"* toparlanması (`C2`–`C3`) | ✅ **GEÇTİ** — `C1` 5 Aralık'ta canlı doğrulandı; `C2`–`C3` için `live.test.tsx`/`App.test.tsx` kanıtları **otomatik testtir** (manuel Chrome kesinti kontrolü 25 Kasım Chrome turunda yapılmıştır). | ✅ **GEÇTİ (Canlı Kesinti Dahil)** — `C1` boş proje mesajları doğrulandı; `C2`–`C3` için 9 Aralık'ta gerçek API süreci durdurulup yenilemede hata + *"Tekrar dene"* düğmesi, ardından API tekrar başlatılıp *"Tekrar dene"* ile proje listesinin geri gelişi canlı doğrulandı. |
| **D (R-M-04)** | **Sunum Senaryosu Baştan Sona (D1–D9):** Yönetici girişi, proje & üye, görev, ikinci oturumda Ekip Üyesi Kanban/yorum/dosya/takvim/raporlar, yetki kısıtı ve çıkış | ✅ **D1, D3–D9 geçti · D2 arayüzde yapılamıyor (`#168`), hazır üyelikli projeyle geçildi.** | ✅ **D1, D3–D9 geçti · D2 arayüzde yapılamıyor (`#168`), hazır üyelikli projeyle geçildi** *(canlı akış doğrulandı, süre: `2.3 sn` otomatik adım akışı)*. |

### 1.4 Açık Hata Durumu (`#164`, `#165`, `#171`) ve `#168` Sunum / Risk Notu
* **Kapanan Kritik ve Orta Hatalar (`#164` & `#165`):** Giriş sınırlayıcısının eşzamanlı (in-flight) isteklerde aşılabildiği **`#164` (Kritik)** ve paylaşılan okul ağı için IP tavanının yükseltilmesini gerektiren **`#165` (Orta)** hataları, **6 Aralık 2026** tarihinde **`#166`** (*`fix: giriş sınırı devam eden istekleri sayar, IP tavanı 500`*, merge commit `1092e34`, uygulama commit `4346668`) ile `develop` dalında kapatılmıştır.
* **Güncel Açık Hata Durumu (`55cdef0`):**
  * **Kritik / Yüksek / Orta açık hata:** **0** (Teslimi engelleyen kritik, yüksek veya orta hata yoktur).
  * **Düşük açık hata:** Yalnızca **`#171` (Düşük — görev geçmişinde proje üyesi olmayan kişinin `"Kullanıcı #1"` görünmesi)** açıktır; temel işlevselliği veya güvenliği engellemez.
* **#168 Gözlemi 1 — Canlı Arayüzde Üye Ekleme Ekranı (`client/src/live/Projects.tsx`):** Backend API'de `POST /api/projects/:id/members` uç noktası tam çalışır ve testli durumdadır; ancak canlı frontend arayüzünde (`ProjectDetail` / `ProjectEditor`) proje üyesi ekleme/çıkarma formu **yer almamaktadır**.
  * *Sunum Önlemi:* Canlı demoda yeni proje açıp arayüzden üye eklemeye çalışmak yerine, `database/demo-veri.sql` ve `database/seed.sql` ile üyelikleri önceden tanımlı projeler (**"Etkinlik Sitesi"** — Utku & Buğra üye; **"SEK TECH Proje Yönetim Platformu"** — tüm ekip üye) üzerinden akış gösterilmelidir. Jüri sorarsa API uç noktası Swagger (`/api/docs`) üzerinden gösterilebilir.
* **#168 Gözlemi 2 — Giriş Ekranındaki "Arayüz Önizlemesi" Bağlantısı (`client/src/App.tsx`):** `/giris` sayfasının altında yer alan *"Çalışma alanını keşfet → Arayüz önizlemesi (`/onizleme`)"* bağlantısı gerçek sunucuya bağlı olmayan yerel/örnek veri modunu (`DemoProvider`) açar.
  * *Sunum Önlemi:* Sunum sırasında kesinlikle `/giris` formuyla giriş yapılıp `/uygulama/projeler` gerçek çalışma alanına geçilmeli, `/onizleme` bağlantısına tıklanmamalıdır.

### 1.5 Ürün Sahibi (PO) UAT Onay Kararı
* **Karar:** **ONAYLANDI** — `#164` (Kritik) ve `#165` (Orta) hataları `#166` (`1092e34`) ile kapatılmış; güncel `develop` (`55cdef0`) üzerinde tüm Must iş akışları, `#62` rapor kabul kriterleri (`7/7`), `#159` demo verisi (`10 / %40 / 3`), **`417` otomatik test** (`289` API + `104` istemci + `24` E2E) ve hem **Chromium** hem **Firefox `142.0.1`** üzerinde `manuel-kontrol-listesi.md` (`A–D`, canlı `C2–C3` dahil) kontrolleri eksiksiz geçmiştir. Kritik/yüksek/orta açık hata kalmadığı (`0`; yalnızca düşük öncelikli `#171` açık) için RC / Final sürümü UAT açısından onaylanmıştır.
* **Onaylayan:** Abdulkahhar Türkoğlu (Ürün Sahibi / Müşteri Temsilcisi) · **Tarih:** 9 Aralık 2026

---

## 2. Demo Senaryosu v1 (10 Dakikalık Adım Adım Akış ve Örnek Veri Hikâyesi)

### 2.1 Sunum Öncesi Hazırlık ve Hesaplar
* **Veri Tazeleme (Sunum Sabahı):** Tarihler `CURRENT_DATE` bazlı olduğu için demo öncesi mutlaka `database/demo-veri.sql` çalıştırılır (`10 görev / %40 / 3 geciken`).
* **Giriş Hesapları (Parola: `Password123!`):**
  * **Pencere 1 (Normal Sekme — Yönetici):** `hakan@sektech.com` (Hakan Koço)
  * **Pencere 2 (Gizli Sekme — Ekip Üyesi):** `utku@sektech.com` (Utku Uzun — *"Etkinlik Sitesi"* üyesi)
  * **Pencere 3 (Opsiyonel Yetki Kontrolü — Proje Dışı Üye):** `umitefe@sektech.com` (Ümit Efe Özkaleli — *"Etkinlik Sitesi"* üyesi değil)
* **Kritik Önlemler:**
  1. Ortak okul Wi-Fi IP'si için tavan `#166` ile `500`'e çıkarılmış olsa da sunum akışını hızlandırmak adına her iki pencerenin girişi **sunumdan önce** yapılıp hazır bekletilir.
  2. **`#168` Kuralı:** `/giris` altındaki *"Arayüz önizlemesi"* bağlantısına tıklanmaz; üye ekleme için arayüz aranmaz, hazır üyelikli projeler kullanılır.
  3. **Rapor Verisini Koruma:** Operasyonel görev açma/taşıma akışı **Proje 1 (`SEK TECH Proje Yönetim Platformu`)** üzerinde veya **"Etkinlik Sitesi"** raporları gösterildikten sonra yapılır; böylece rapor ekranındaki **`10 görev / %40 / 3 geciken`** hikâyesi bozulmaz.

### 2.2 Örnek Veri Hikâyesi ("Etkinlik Sitesi")
> *"Bir konferans ve atölye bilet satış sitesi geliştiriyoruz. Ekipte Proje Yöneticisi Hakan, geliştiriciler Utku ve Buğra yer alıyor. 10 görevin 4'ü bitti (%40), ancak Utku'da 2, Buğra'da 1 olmak üzere toplam 3 kritik görev gecikmiş durumda. Müşteri ve yönetici, hangi işin kimde takıldığını ve son 1 haftada ne kadar yol alındığını tek ekrandan görmek istiyor."*

### 2.3 Adım Adım Ekran Geçişleri ve Süre Dağılımı (10 Dakika)

| Süre | Bölüm & Konuşmacı | Ekran / Adres | Canlı Aksiyon ve Vurgu |
| :--- | :--- | :--- | :--- |
| **00:00 – 01:30** *(1,5 dk)* | **Problem & Hikâye** *(Abdulkahhar)* | Giriş slaytı | "Etkinlik Sitesi" ekibinin dağınık takip, sorumluluk belirsizliği ve geciken işleri fark edememe problemini anlat. |
| **01:30 – 02:30** *(1 dk)* | **Çözüm & RBAC** *(Hakan)* | `/uygulama/projeler` (Pencere 1 & 2) | Yönetici oturumunda *"Yeni proje"* ve *"Düzenle"* yetkilerini; Ekip Üyesi oturumunda bunların gizli olduğunu göster. Proje dışı üyenin (`umitefe`) yetkisiz projede `404` aldığını vurgula. |
| **02:30 – 04:15** *(1,75 dk)* | **Görev & Kanban + Atomik Geçmiş** *(Ümit / Mustafa)* | `/uygulama/projeler/1/gorevler` | Yönetici yeni görev açıp Utku'ya atar. Pencere 2'de (Utku) kartı sürükle-bırak (veya klavye seçiciyle) `To Do → In Progress → Done` taşır, `F5` ile kalıcılığı gösterir. Detay modalında yorum yazar ve atomik **Durum Geçmişi** kaydını gösterir (`Esc` ile odak dönüşü). |
| **04:15 – 05:15** *(1 dk)* | **Takvim & Salt Okunur Gantt** *(Ümit)* | `/uygulama/projeler/3/takvim` | *"Etkinlik Sitesi"* takviminde görev tarihlerini ve ay geçişini göster. **Gantt** düğmesine tıklayıp salt okunur zaman çizelgesini ve metin tarih etiketlerini sergile. |
| **05:15 – 06:30** *(1,25 dk)* | **Güvenli Dosya Paylaşımı** *(Mustafa)* | `/uygulama/projeler/1/dosyalar` | Geçerli bir PDF'i göreve bağlayarak yükle, görev filtresini uygula ve Utku oturumundan indir. Ardından `.exe` seçildiğinde sistemin anında reddettiğini göster. |
| **06:30 – 08:30** *(2 dk)* | **3 Temel Rapor & Karar Desteği** *(Abdulkahhar / Buğra)* | `/uygulama/projeler/3/raporlar` | **"Etkinlik Sitesi"** raporunu aç: **1) Proje İlerlemesi:** `10` görev, **`%40`**, `4 Done / 3 In Progress / 3 To Do`, **`3 geciken`**. **2) Kişi Bazlı Tamamlama:** Utku (`2` geciken) ve Buğra (`1` geciken) dağılımıyla iş yükü dengeleme kararını anlat. **3) Tarih Aralıklı İlerleme:** Son 7 günü sorgula (`3` tamamlanan) ve ters tarih doğrulamasını göster. |
| **08:30 – 10:00** *(1,5 dk)* | **Kalite Kanıtları & Kapanış** *(Utku / Mert)* | Özet slayt / CI & Staging kanıtları | `289` API + `104` istemci + `24` E2E testi, Chromium + Firefox `142.0.1` doğrulaması, `<10 ms` rapor hızı, `33 sn` geri yükleme provası ve Docker'sız yedek demo güvencesini özetleyip soruları al. |

---

## 3. Olası Müşteri / Jüri Soruları ve Hazır Cevaplar (Q&A)

1. **Soru: Gantt şemasında neden sürükle-bırak tarih düzenleme ve milestone (kilometre taşı) yok?**  
   **Cevap:** 14 Kasım ekip kararı (Karar 14) doğrultusunda ders kapsamındaki *"Kanban veya Gantt"* gereksiniminde ana iş akışımızı tam etkileşimli Kanban panosu olarak tamamladık. Gantt şemasını kapsam şişmesini önlemek için mevcut görev tarihlerinden beslenen **salt okunur zaman çizelgesi** olarak sunduk; düzenleme ve milestone özellikleri v1.1 (dönem sonrası) kapsamındadır.

2. **Soru: Günlük/haftalık/aylık ayrı periyodik trend grafikleri veya PDF/CSV dışa aktarım neden yer almıyor?**  
   **Cevap:** 14 Kasım kapsam sadeleştirmesiyle raporlama modülünü yöneticinin anlık karar almasını sağlayan **3 çekirdek rapora** odakladık: *Proje İlerleme Yüzdesi*, *Kişi Bazlı Tamamlama* ve *İki Ucu Dahil Tarih Aralıklı İlerleme*. Periyodik burndown ve dışa aktarım formatları sonraki sürüm backlog'unda kayıtlıdır.

3. **Soru: Dosya yükleme ve indirme var ama yüklenen dosyayı silme (`DELETE`) neden yok?**  
   **Cevap:** Mevcut v1.0 kapsamında önceliği güvenli yükleme, göreve bağlama ve yetkili indirme akışına verdik. Yanlışlıkla proje dokümanı silinmesini önlemek ve denetim izini korumak adına dosya silme uç noktası (`DELETE /api/files/:id`) v1.0 kapsamı dışında bırakıldı; sonraki sürümde yetkili silme olarak eklenebilir.

4. **Soru: Sisteme kaba kuvvet (brute-force) parola denemesi yapılırsa ne oluyor? Ortak okul ağı gibi yerlerde kullanıcılar birbirini kilitler mi?**  
   **Cevap:** Giriş uç noktasında 15 dakikada 5 başarısız denemeden sonra `429 Too Many Requests` dönen hız sınırlayıcı (`loginRateLimit.js`) bulunuyor; `#158` ile bu sınır **IP + e-posta** bazlı çalışır hale getirildi. Yanıtı bekleyen istekler de sayılır, aynı anda gönderilen denemeler de sınırı aşamaz (#166, R-AUTH-09); paylaşılan ağlar için IP tavanı 500 olarak güncellenmiştir (#165). Ayrıca staging ortamında API (`127.0.0.1:5001`) ve veritabanı (`127.0.0.1:5434`) dış ağa kapatılarak yalnızca nginx vekili (`:3001`) dışarı açılmıştır.

5. **Soru: Zararlı dosya (örneğin uzantısı `.pdf` yapılmış bir `.exe` veya HTML dosyası) yüklenmeye çalışılırsa nasıl engelliyorsunuz?**  
   **Cevap:** Yalnızca dosya uzantısına güvenmiyoruz. İstemci tarafında ön kontrol yapılsa da asıl güvenlik sunucuda sağlanır: dosya boyutu tam `10 MB` (`10.485.760 B` — `+1 bayt` `413` ile reddedilir) sınırından geçer, ardından dosyanın ilk baytları (**magic byte / içerik imzası**) doğrulanır. Geçerli dosyalar UUID adıyla statik servis edilmeyen bir dizinde saklanır ve yalnızca JWT yetki kontrolünden geçtikten sonra stream olarak indirilir.

6. **Soru: Bir ekip üyesi URL'deki proje ID'sini değiştirerek üyesi olmadığı projenin görevlerine, dosyalarına veya raporlarına erişebilir mi?**  
   **Cevap:** Hayır. Tüm API uç noktaları sunucu tarafında JWT kimliği ve proje üyeliği denetimi yapar. Üyesi olmayan bir kullanıcı başka bir projenin URL'sini veya API uç noktasını çağırdığında `404` / `403` yanıtı alır; projenin adı, görevleri, yorumları, dosyaları veya rapor verileri kesinlikle sızdırılmaz (tüm API ve E2E testleriyle kanıtlanmıştır).

7. **Soru: Canlı kullanımda veya sunum sırasında bir yönetici yanlışlıkla tüm projeyi silerse veriler kurtarılabilir mi?**  
   **Cevap:** Evet. `scripts/backup.*` ve `scripts/restore.*` betikleriyle hem PostgreSQL veritabanı (`pg_dump`) hem de yüklenen dosyalar (`/app/uploads`) yedeklenmektedir. GitHub Actions üzerinde koşan otomatik felaket kurtarma provamızda (`scripts/staging-restore-rehearsal.sh`), silinen proje ve dosyaların 7 tablo ve MD5 doğrulamasıyla birebir geri yüklenmesi **33 saniyede** tamamlanmıştır.

8. **Soru: Sunum bilgisayarında Docker Desktop çalışmazsa veya internet kesilirse demoyu nasıl yapacaksınız?**  
   **Cevap:** `#80` kapsamında hazırlanan **Docker'sız yedek demo ortamımız** (`scripts/yedek-demo.ps1`) mevcuttur. Yerel PostgreSQL ve Node.js üzerinde tek betikle tamamen çevrimdışı (offline) olarak veritabanı, demo verisi, API ve arayüz ayağa kaldırılabilmektedir.

9. **Soru: Görev sayısı arttığında rapor ekranları yavaşlar mı? Performans ölçümü yaptınız mı?**  
   **Cevap:** `004_raporlama_indeksleri.sql` migration'ı ile durum/bitiş tarihi, kişi gruplaması, oluşturulma tarihi ve durum geçmişi için 4 adet bileşik indeks ekledik. Canlı ortam ölçümümüzde proje ilerleme raporu **`7.6 ms`**, tarih aralıklı ilerleme raporu **`9.9 ms`** sürede yanıt vermektedir; bu değer SRS'teki `< 1 saniye` hedefinin çok altındadır.

10. **Soru: Kişi bazlı tamamlama raporu ekip üyelerini sıralamak veya performans puanı vermek için mi tasarlandı?**  
    **Cevap:** Hayır. Her görevin teknik zorluğu ve eforu farklıdır; bu nedenle ekran üzerinde de açıkça *"Görev sayıları iş yükü dağılımını gösterir; performans puanı değildir"* uyarısı yer alır. Amaç, geciken işlerin hangi üyede biriktiğini şeffaf biçimde görüp ekip içi iş yükünü dengelemektir.

11. **Soru: Yeni proje oluşturduktan sonra arayüzden proje üyesi ekleme ekranını neden göremedik (`#168`)?**  
    **Cevap:** Üye ekleme/çıkarma iş mantığı backend API'de (`POST /api/projects/:id/members`) tam olarak uygulanmış ve test edilmiştir. v1.0 sürümünde frontend geliştirme önceliği günlük kullanılan Kanban, Takvim/Gantt, Dosya ve 3 Rapor ekranlarına verildiği için üye yönetimi arayüzü v1.1 kapsamına alınmıştır; mevcut sürümde üyelikler seed/demo betikleri ve API üzerinden yönetilmektedir.
