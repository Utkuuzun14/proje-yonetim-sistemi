# SEK TECH — Sunumda Teknik Mimari Anlatımı

| | |
|---|---|
| Kart | #79 · Sprint 8 (Mustafa Şahin – Backend) |
| Tarih | 5 Aralık 2026 · teslim ve müşteri sunumu 7 Aralık Pazartesi |
| Sunumdaki yeri | Slayt 3 "Mimari" ([slayt taslağı](sunum-slayt-taslagi.md)) ve Canlı Demo Bölüm A'nın (02:30–06:30) BE anlatımı ([sunum kurgusu](../urun/62-rapor-kabul-ve-sunum-kurgusu.md)) |
| Kaynak | `develop` (#161 birleştikten sonra) · ayrıntılı gerekçeler: [teknoloji notu ve mimari](../backend/teknoloji-notu-ve-mimari.md), [API sözleşmesi](../backend/api-sozlesmesi.md) |

Bu belge sunumda **söylenecek metni** ve jüri sorularına hazır cevapları içerir. Sayılar bu belgenin
yazıldığı andaki `develop` dalından alınmıştır; RC koşusunda (#74) değişirse oradaki sayılar esas alınır.

---

## 1. Tek bakışta mimari (slayt görseli)

```
 Tarayıcı                         Sunucu (Node.js 20)                               Veri
┌─────────────────────┐ HTTPS ┌───────────────────────────────────────────────┐  pg  ┌──────────────────┐
│ React 19 + TS       │ JSON  │ Express 4                                     │ ───► │ PostgreSQL 15    │
│ (Vite, nginx'te     │ ────► │  helmet · CORS · 1 MB gövde sınırı            │      │ 8 tablo          │
│  statik sunulur)    │ Bearer│  routes → authenticate (JWT) → authorize      │      │ (roller, kullanıcı│
│                     │  JWT  │        (RBAC) → validate → controller         │      │  proje, üyelik,   │
│ Proje · Kanban ·    │ ◄──── │        → service (iş kuralı)                  │      │  görev, durum     │
│ Takvim/Gantt ·      │{data} │        → repository (parametreli SQL)         │      │  geçmişi, yorum,  │
│ Dosya · Raporlar    │{error}│  errorHandler: tek tip hata yanıtı            │      │  dosya)           │
└─────────────────────┘       │  /api/docs → Swagger UI (OpenAPI 1.0.0)       │      └──────────────────┘
                              │  Dosyalar: diskte, yalnız yetkili indirme ile │
                              └───────────────────────────────────────────────┘
 Ortamlar: Docker Compose (geliştirme, tek komut) · Staging (nginx /api vekili, #73) · Yedek demo (Docker'sız, #80/#169)
```

**Slayt 3 için tek cümle:** "Üç katmanlı bir web uygulaması: React arayüzü, Express REST API'si ve
PostgreSQL; her istek kimlik, rol ve proje üyeliği kontrolünden geçiyor, API'nin tamamı Swagger'da belgeli."

---

## 2. Konuşma metni (≈ 60 saniye)

Canlı demoda Ümit ekranı kullanırken Mustafa arka planda ne olduğunu anlatır. Sırayla, ekrandaki adıma
bağlanarak:

1. **Giriş (Ümit giriş yaparken, ~15 sn)**
   "Giriş yaptığımızda sunucu parolayı bcrypt ile özetlenmiş hâliyle karşılaştırıyor ve 8 saatlik bir JWT
   veriyor. Kaba kuvvete karşı aynı hesap için 15 dakikada 5 hatalı denemeden sonra giriş kilitleniyor;
   aynı anda gönderilen denemeler de sayılıyor. Okul ağı gibi ortak IP'de diğer kullanıcılar etkilenmiyor."

2. **Proje listesi (~10 sn)**
   "Yönetici tüm projeleri, ekip üyesi yalnız üyesi olduğu projeleri görüyor. Üye olmadığınız bir projeyi
   adresten açmaya çalışırsanız 404 alırsınız; 403 bile demiyoruz ki projenin varlığı sızmasın."

3. **Kanban'da durum taşıma (~15 sn)**
   "Kartı taşıdığımızda görev durumu ve durum geçmişi aynı veri tabanı işleminde (transaction) yazılıyor.
   Yani geçmiş kaydı olmadan durum değişmiyor; raporlardaki 'bu aralıkta tamamlanan' sayısı da bu
   geçmişten hesaplanıyor."

4. **Dosya (~10 sn)**
   "Dosyalar 10 MB ve izinli türlerle sınırlı; türü kullanıcının beyanından değil dosyanın ilk
   baytlarından kontrol ediyoruz. Diskte rastgele adla saklanıyor ve doğrudan adresten
   açılamıyor; yalnız projeye üye olan kullanıcı API üzerinden indirebiliyor."

5. **Raporlar ve kapanış (~10 sn)**
   "Raporlar veri tabanında tek sorguda hesaplanıyor; demo projesinde 10 görevden 4'ü bitti, %40,
   3 geciken. API'nin 27 uç noktasının tamamı Swagger'da belgeli ve her değişiklikte CI'da sunucu, arayüz
   ve uçtan uca testler çalışıyor."

> Süre sıkışırsa 1, 3 ve 5. maddeler yeterlidir (~35 sn).

---

## 3. Katmanlar ve sorumluluklar

| Katman | Nerede | Ne yapar | Örnek |
|---|---|---|---|
| Arayüz | `client/src` (React 19, TypeScript, Vite) | Sayfalar, oturum, API istemcisi | `live/Tasks.tsx`, `live/Reports.tsx` |
| Yönlendirme | `server/src/app.js`, `modules/*/*.routes.js` | URL ↔ controller, middleware zinciri | `/api/projects/:id/tasks` |
| Middleware | `server/src/middleware` | JWT doğrulama, RBAC, girdi doğrulama, giriş sınırı, tek tip hata | `authenticate`, `authorize('project:create')`, `loginRateLimit` |
| Controller | `modules/*/*.controller.js` | HTTP'yi okur, servisi çağırır, `{ data }` döner | — |
| Service | `modules/*/*.service.js` | İş kuralları; HTTP bilmez, birim testi kolay | üyelik kontrolü, durum geçişi |
| Repository | `modules/*/*.repository.js` | Yalnız parametreli SQL (`pg`) — SQL enjeksiyonuna kapalı | rapor sorguları (`COUNT … FILTER`) |
| Veri | `database/init.sql`, `migrations/002–004`, `seed.sql`, `demo-veri.sql` | Şema, kısıtlar, indeksler, örnek/demo veri | 8 tablo |

**Modüller:** `auth`, `users`, `projects` (+ üyelik), `tasks` (+ yorum, durum geçmişi), `files`, `reports`, `health`.

---

## 4. Güvenlik kararları (jürinin en çok sorduğu kısım)

| Risk | Önlem | Kanıt |
|---|---|---|
| Parola sızması | bcrypt (maliyet 12), parola kuralı (SRS FR-01) | `auth.service.js`, birim testleri |
| Kaba kuvvet | IP + e-posta başına 15 dk'da 5 hata, IP tavanı 500; eşzamanlı istekler de sayılır | `loginRateLimit.js`, R-AUTH-09/10 (#164, #165, PR #166) |
| Yetkisiz erişim | JWT + rol izinleri her istekte VT'den okunur (rol değişikliği anında geçerli) | `authorize.js`, RBAC testleri |
| Başka projeyi görme | Üye olmayana 404 (varlık sızdırılmaz) | TS-ROL-04 |
| Zararlı dosya | 10 MB, tek dosya, uzantı izin listesi + bayt imzası (magic bytes) kontrolü; diskte UUID adla, statik sunum yok | `files.upload.js`, `files.validation.js`, `files.service.js` |
| Hata ayrıntısı sızması | 500'lerde iç ayrıntı istemciye gitmez; tek tip `{ error: { code, message } }` | `errorHandler.js` |
| Başlık/CORS | `helmet`, CORS kaynağı ortam değişkeniyle kısıtlı (staging'de arayüz adresi) | `app.js`, `docker-compose.staging.yml` |

---

## 5. Dağıtım ve kalite güvencesi

| Ortam | Nasıl | Amaç |
|---|---|---|
| Geliştirme | `docker compose up` (db + server + client/nginx), tek komut | Herkesin aynı ortamı |
| Staging | `docker-compose.staging.yml`, nginx `/api` vekili, API/VT yalnız 127.0.0.1 | Prova, yedekten geri yükleme provası (#73) |
| Yedek demo | `scripts/yedek-demo.ps1` — yalnız Node 20 + PostgreSQL 15 | Sunum makinesinde Docker çalışmazsa (#80, #169) |

**CI (her PR'da, GitHub Actions):** sunucu ve arayüz için lint + build + test, ardından Docker Compose ile tam
sistem kurulumu, smoke testi ve Playwright uçtan uca testleri. Birleştirme için CI yeşil + en az bir onay şart.

**Test sayıları (5 Aralık, yerel koşu):** sunucu 286 (#166 ile 289) · arayüz 104 · uçtan uca 24 ·
rapor doğruluk testleri R-01–R-07. Sözleşme testi (`openapi.test.js`) her route'un Swagger'da belgeli
olduğunu denetler.

---

## 6. Olası sorular ve kısa cevaplar

| Soru | Cevap |
|---|---|
| Neden Node.js + Express? | Arayüzle aynı dil (JavaScript/TypeScript), tek kişilik backend kadrosu ve 9 haftalık takvim için en hızlı kurulum; karşılaştırma [teknoloji notunda](../backend/teknoloji-notu-ve-mimari.md) §1. |
| Neden ORM yok? | Sorgular az ve raporlar SQL'e çok uygun (`FILTER`, CTE). Parametreli sorgularla güvenli, ne çalıştığı açık. |
| JWT çalınırsa? | 8 saatte geçersiz olur; rol/izin her istekte VT'den okunduğu için yetki düşürmek hemen etkili. SRS'teki 1 saat + refresh token modeli açık karar olarak belgelendi. |
| Aynı karta iki kişi aynı anda dokunursa? | Durum değişikliği ve geçmiş kaydı tek transaction'da; son yazan kazanır, geçmişte iki değişiklik de görünür. |
| Ölçeklenir mi? | API durumsuz (JWT), yatayda çoğaltılabilir. Tek sınırlama: giriş sınırı sayaçları bellekte; birden çok örnekte Redis gibi ortak depoya taşınmalı. |
| Veri kaybına karşı? | `scripts/backup.*` / `restore.*` ile yedek ve staging'de geri yükleme provası yapıldı (#73). |
| Dosyalar nerede? | Sunucu diskinde (`UPLOAD_DIR`, Docker'da kalıcı volume); meta veri `files` tablosunda. |
| API'yi nasıl test ederim? | `/api/docs` — Swagger UI'dan giriş yapıp tüm uç noktalar denenebilir. |
