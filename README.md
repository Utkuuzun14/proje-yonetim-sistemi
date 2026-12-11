# Proje Yönetim Sistemi

**SEK TECH** ekibinin Yazılım Proje Yönetimi dersi kapsamında geliştirdiği, Azure Boards'tan ilham alan web tabanlı proje yönetim platformu.
Küçük ve orta ölçekli yazılım ekipleri projelerini, görevlerini ve ilerlemesini tek bir web arayüzünden yönetebilir.

- **Dönem:** 5 Ekim – 7 Aralık 2026 · 9 haftalık sprint (Sprint 0–8) + teslim günü
- **Resmi plan:** [docs/yol-haritasi.pdf](docs/yol-haritasi.pdf) — SEK TECH Proje Yol Haritası ve Görev Dağılımı Raporu, Sürüm 1.0
- **Takip panosu:** [SEK TECH – Proje Panosu](https://github.com/users/Utkuuzun14/projects/1) — panoda kartı olmayan iş yapılmamış sayılır

## Ürün modülleri

| Kod | Modül | Kapsam | Hafta |
|---|---|---|---|
| M1 | Proje & Görev Yönetimi | Proje oluşturma (ad, açıklama, başlangıç–bitiş); görev tanımlama, kişiye atama; To Do / In Progress / Done | H4–H5 |
| M2 | Kullanıcı & Rol Yönetimi | Yönetici ve Ekip Üyesi rolleri; role göre yetkiler | H3–H4 |
| M3 | Takvim & Zaman Yönetimi | Görev tarihlerinin takvimde izlenmesi; Kanban panosu ve Gantt şeması | H5–H6 |
| M4 | Dokümantasyon & Dosya Paylaşımı | Projeye doküman yükleme ve ekip erişimi; yorumlarla iletişim | H5–H6 |
| M5 | Raporlama & Analiz | Yüzdelik ilerleme; kişi bazlı tamamlama; günlük/haftalık/aylık raporlar | H6–H7 |

Önceliklendirme (MoSCoW) yol haritasının 2.3 bölümündedir ve Sprint 0'da kesinleşir.

## Ekip

| Ekip üyesi | Birincil rol | İkincil rol (öneri) | GitHub |
|---|---|---|---|
| Hakan Koço | Proje Yöneticisi | Scrum Master | [@HakanKoco](https://github.com/HakanKoco) |
| Abdulkahhar Türkoğlu | Müşteri Temsilcisi | Ürün Sahibi (PO), Wireframe/UX | [@trkglAbdulkahhar](https://github.com/trkglAbdulkahhar) |
| Mert Yanık | Raporlama Sorumlusu | Dokümantasyon Sorumlusu | [@mrtynk](https://github.com/mrtynk) |
| Ümit Efe Özkaleli | Frontend Geliştirici | UI Tasarım (hi-fi) | [@umitefe0](https://github.com/umitefe0) |
| Mustafa Şahin | Backend Geliştirici | API Dokümantasyonu | [@MsahinSft](https://github.com/MsahinSft) |
| Buğra Durmuş | Veri Tabanı Yöneticisi | DevOps, Backend destek | [@drmsbgr](https://github.com/drmsbgr) |
| Utku Uzun | Test Uzmanı (QA) | CI Sorumlusu | [@Utkuuzun14](https://github.com/Utkuuzun14) |

İkincil roller öneridir; Sprint 0'da ekipçe onaylanır.

## Kilometre taşları

| Kod | Tarih | Kilometre taşı | Başarı kriteri | Sorumlu |
|---|---|---|---|---|
| M1 | 18 Ekim | Analiz tamamlandı | SRS v1.0 onaylı; backlog tahminlenmiş; ER diyagramı ve API sözleşmesi taslağı hazır | Hakan, Abdulkahhar |
| M2 | 25 Ekim | Tasarım & altyapı hazır | Hi-fi mockup onaylı; CI her PR'da çalışıyor; giriş/kayıt uçtan uca çalışıyor; tek komutla kurulum | Ümit, Utku, Buğra |
| M3 | 8 Kasım | MVP · ara demo | Rol bazlı giriş, proje ve görev yönetimi, atama ve Kanban uçtan uca; `v0.5` etiketi | Hakan |
| M4 | 22 Kasım | Özellik dondurma | Beş modülün Must özellikleri tamam; yeni özellik eklenmez | Hakan, Abdulkahhar |
| M5 | 29 Kasım | Sürüm adayı (RC) | Kritik/yüksek önemde açık hata yok; yayın ortamında çalışıyor; Test Raporu v1 | Utku, Buğra |
| M6 | 7 Aralık | Teslim & müşteri sunumu | Demo, dokümantasyon, test raporu ve süreç kanıtları teslim edildi | Tüm ekip |

Her kilometre taşı GitHub'da aynı adla bir milestone'dur; haftalık kartlar ilgili milestone'a bağlıdır.

## Teknoloji yığını

Ekip Sprint 0–2'de aşağıdaki yığınla ilerlemektedir; repodaki kod ve CI bu yığına göre kuruludur.

| Katman | Teknoloji | Durum |
|---|---|---|
| Metodoloji | Scrum — 1 haftalık sprint (Sprint 0–8) | Uygulanıyor |
| Ön yüz | React 19 + TypeScript + Vite | Prototip: #93 |
| Arka yüz | Node.js 20 + Express 4, JWT, Swagger (OpenAPI 3) | `develop`'ta ([teknoloji notu](docs/backend/teknoloji-notu-ve-mimari.md)) |
| Veri tabanı | PostgreSQL 15 | `develop`'ta ([database/](database/)) |
| Takip aracı | GitHub Projects + Issues | Uygulanıyor |
| CI | GitHub Actions — her PR'da test + tek komutla kurulum smoke testi | Uygulanıyor |

> 8 Ekim karar toplantısının resmî tutanağı ([karar-tutanagi.md](docs/sablonlar/karar-tutanagi.md)) henüz
> doldurulmamıştır; yukarıdaki tablo fiilen kullanılan yığını gösterir. Tutanak işlendiğinde bu not kaldırılacaktır.

## Klasör yapısı

```
proje-yonetim-sistemi/
├── client/            # Ön yüz (React + Vite, nginx ile sunulur)
├── server/            # Arka yüz / API (Express, Swagger: server/src/docs/openapi.yaml)
├── database/          # Şema, migration'lar, seed ve demo verisi, rapor sorguları
├── scripts/           # Staging dağıtımı, yedekleme/geri yükleme, yedek demo
├── e2e/               # Uçtan uca testler (Playwright)
├── docs/              # Dokümantasyon
│   ├── yol-haritasi.pdf
│   ├── sablonlar/     # Haftalık rapor, karar tutanağı, toplantı notu şablonları
│   └── sprints/       # Haftalık sprint raporları
└── .github/           # Issue ve PR şablonları
```

## Kurulum

Üç yol vardır. Sunum ve değerlendirme için **1. yol** yeterlidir. Docker çalışmazsa **3. yol** yedektir.
Çalışan sistemin örnek demo kaydı: [docs/final/demo-video.webm](docs/final/demo-video.webm).

| Yol | Ne zaman | Gereksinim | Arayüz |
|---|---|---|---|
| 1. Docker Compose | Varsayılan kurulum, değerlendirme | Docker Desktop | http://localhost:3000 |
| 2. Staging | Yayın ortamı provası, sunum makinesi | Docker Desktop | http://localhost:3001 |
| 3. Yedek demo (Docker'sız) | Docker kurulamıyor ya da çalışmıyor | Node.js 20+, PostgreSQL 15 | http://127.0.0.1:4173 |

Örnek kullanıcılar (tüm yollarda): `hakan@sektech.com` (Yönetici), `utku@sektech.com` (Ekip Üyesi) … şifre **`Password123!`**

### 1. Docker Compose (tek komut)

Gereksinim: [Docker Desktop](https://www.docker.com/products/docker-desktop/) (veya Docker + Compose).

```bash
git clone https://github.com/Utkuuzun14/proje-yonetim-sistemi.git
cd proje-yonetim-sistemi
docker compose up --build -d
```

Tek komutla **veri tabanı + API + arayüz** ayağa kalkar. Tablolar, migration'lar ve örnek veri, boş volume ilk oluşturulurken otomatik yüklenir.

| Ne | Adres |
|---|---|
| Arayüz | http://localhost:3000 |
| API dokümanı (Swagger) | http://localhost:5000/api/docs |
| Sağlık kontrolü | http://localhost:5000/api/health |
| PostgreSQL (DBeaver, pgAdmin…) | `localhost:5433` · kullanıcı `admin` · şifre `password` · VT `sektech` |

Kapatmak için `docker compose down` (verileri de silmek için `docker compose down -v`).
Arayüz nginx üzerinden sunulur; `/api` istekleri aynı adres üzerinden API'ye aktarılır. Ek profil veya `.env` dosyası gerekmez.

**Sunum verisi (rapor demosu):** "Etkinlik Sitesi" projesini (10 görev, %40, 3 geciken) bugünün tarihine göre kurar. Tekrar çalıştırınca sayılar sıfırlanır; diğer projelere dokunmaz.

```bash
docker exec -i sektech-db psql -U admin -d sektech -v ON_ERROR_STOP=1 < database/demo-veri.sql
```

### 2. Staging (yayın ortamı)

Geliştirme ortamından ayrı portlarda, yalnız arayüz dışarı açık olacak şekilde kurar, uçtan uca doğrular ve demo verisini yükler.
Yedekten geri yükleme provası ve sunum günü komutları: [database/devops-ciktilari.md §9](database/devops-ciktilari.md).

```bash
./scripts/staging-deploy.sh                  # Windows: .\scripts\staging-deploy.ps1
./scripts/staging-restore-rehearsal.sh       # yedek → kaza → geri yükleme provası
```

### 3. Yedek demo ortamı (Docker'sız, Windows)

Sunum makinesinde Docker açılmazsa sistemi yerel PostgreSQL 15 ve Node.js 20+ ile kurar. Ayrı bir VT (`sektech_demo`) kullanır, geliştirme verisine dokunmaz.

```powershell
.\scripts\yedek-demo.ps1 -DbPassword <postgres_parolası>    # ilk kurulum ~2 dk (npm ci + derleme)
.\scripts\yedek-demo.ps1 -DbPassword <...> -SkipInstall    # sonraki açılışlar, birkaç saniye
.\scripts\yedek-demo.ps1 -Stop                             # kapat
```

Betik VT'yi oluşturur, şema + migration + örnek veri + demo verisini yükler, API'yi (`:5000`) ve derlenmiş arayüzü (`:4173`) arka planda başlatır, ardından giriş ve demo raporunu doğrular. Seçenekler: `-DbPort`, `-DbUser` (varsayılan `postgres`), `-Reset` (VT'yi sıfırdan kur), `-ApiPort`, `-WebPort`.
PowerShell betik çalıştırmayı engellerse: `powershell -ExecutionPolicy Bypass -File .\scripts\yedek-demo.ps1 ...`

### Sorun giderme

| Belirti | Çözüm |
|---|---|
| `port is already allocated` / port kullanımda | Aynı portu kullanan diğer kurulumu kapatın (`docker compose down`, `.\scripts\yedek-demo.ps1 -Stop`) ya da yerel PostgreSQL servisini durdurun |
| Yeni tablo/sütun hatası (eski volume) | Migration'lar yalnız boş volume'de otomatik çalışır: `docker compose down -v` ve yeniden `up` (veriler silinir) ya da [database/migrations/README.md](database/migrations/README.md) |
| Girişte 429 "Çok fazla başarısız deneme" | Aynı hesaba 15 dk içinde 5 yanlış parola. 15 dk bekleyin ya da API'yi yeniden başlatın (`docker compose restart server`) |
| Rapor sayıları sunumdan farklı | Demo verisini yeniden yükleyin (yukarıdaki `demo-veri.sql` komutu) |
| Windows'ta `psql` ile Türkçe karakterler bozuk | `PGCLIENTENCODING=UTF8` ayarlayın (betikler kendisi ayarlar) |

### Geliştirici kurulumu ve testler

- API: [server/README.md](server/README.md) (`npm test`: birim + API testleri, gerçek PostgreSQL)
- Arayüz: [client/README.md](client/README.md) (`npm test`, `npm run check`)
- Uçtan uca: `e2e/` (Playwright; CI'da Docker Compose üzerinde koşar)

## Çalışma düzeni

Sprint törenleri, dal/commit kuralları ve Tamamlandı Tanımı (DoD) için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın.
Haftalık raporlar [docs/sprints](docs/sprints), şablonlar [docs/sablonlar](docs/sablonlar) klasöründedir.
