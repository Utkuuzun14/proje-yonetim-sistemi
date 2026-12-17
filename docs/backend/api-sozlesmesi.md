# API Sözleşmesi — v1.0

| | |
|---|---|
| Kart | #30 (iskelet + sözleşme v0.5) · #37 (auth) · #44 (RBAC + proje) · #51 (görev/yorum) · #58 (dosya) · #65 (rapor) · **#72 (v1.0, stabilizasyon)** |
| Makine tarafından okunur hali | `server/src/docs/openapi.yaml` (sürüm 1.0.0) · çalışırken **http://localhost:5000/api/docs**, JSON: `/api/openapi.json` |
| Uyum denetimi | `server/tests/unit/openapi.test.js`: uygulamadaki her rota dokümanda, dokümandaki her rota uygulamada olmalı |
| Dondurma | v0.5: Sprint 2 sonunda Hakan (#33). v1.0: M5 sürüm adayı (#72); 19 yoldaki 27 uç noktanın (işlem) hepsi uygulandı ve Swagger'da belgeli (`openapi.test.js`), taslak kalmadı. |

## 1. Ortak yanıt formatı

Başarılı:

```json
{ "data": { "id": 1, "name": "Hakan Koço" } }
```

Hata:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Gönderilen veriler geçersiz.",
    "details": [{ "field": "email", "message": "Geçerli bir e-posta adresi girin." }]
  }
}
```

| HTTP | `code` | Ne zaman |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Girdi doğrulaması başarısız (`details` alan bazlı) |
| 400 | `INVALID_JSON` | İstek gövdesi bozuk JSON |
| 400 | `BAD_REQUEST` | Adres okunamadı (ör. bozuk URL kodlaması `%E0%A4`) (#72) |
| 401 | `UNAUTHORIZED` | Token yok, geçersiz, süresi dolmuş; yanlış e-posta/şifre |
| 403 | `FORBIDDEN` | Giriş yapılmış ama rolün bu işlem için izni yok (RBAC, #44) |
| 404 | `NOT_FOUND` | Kayıt veya uç nokta yok |
| 409 | `CONFLICT` | Tekil alan çakışması (ör. kayıtlı e-posta) ya da ilişkili kayıt istek sürerken silindi (#72) |
| 413 | `PAYLOAD_TOO_LARGE` | İstek gövdesi 1 MB (JSON) ya da yüklenen dosya 10 MB sınırını aşıyor |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | Gövde UTF-8 dışı bir kodlamayla gönderildi |
| 429 | `TOO_MANY_REQUESTS` | 15 dk içinde aynı IP + e-posta için 5 ya da aynı IP için toplam 500 başarısız giriş (SRS 4.2, #146, #165); yanıtı bekleyen istekler de sayılır (#164); `Retry-After` başlığı |
| 500 | `INTERNAL_ERROR` | Beklenmeyen hata — ayrıntı istemciye gönderilmez, sunucu loguna yazılır |
| 503 | `SERVICE_UNAVAILABLE` | Veri tabanına ulaşılamıyor (`/api/health`) |

**Backend'de kullanım:** hatalar `throw AppError.badRequest(...)`, `AppError.notFound(...)` vb. ile fırlatılır;
`errorHandler` middleware'i bunları yukarıdaki formata çevirir. Controller'larda `res.status(4xx)` yazılmaz.

**Frontend'de kullanım:** `response.error.code` ile dallanılır, `message` kullanıcıya gösterilir, `details` form
alanlarının altına yazılır.

## 2. Kimlik doğrulama

- `POST /api/auth/login` → `{ data: { user, token } }`
- Sonraki isteklerde: `Authorization: Bearer <token>` (JWT, HS256, 8 saat). Başka algoritmayla imzalanmış (`alg: none` dahil) ya da `sub` değeri geçerli kimlik olmayan token → 401 (#72).
- Token içeriği: `sub` (kullanıcı id), `role` (`Yönetici` | `Ekip Üyesi`)
- Parola kuralı (SRS FR-01): en az 8 karakter; büyük harf, küçük harf, rakam ve özel karakter. Özet: bcrypt, maliyet 12.
- Giriş deneme sınırı (SRS 4.2, #146): yalnız 401 sayılır. Aynı IP + e-posta için 15 dakikada 5 başarısız deneme → 429; aynı IP'nin tüm e-postalar için toplamı en fazla 500. Yanıtı bekleyen istekler de sayılır (#164): aynı hesaba aynı anda 6. istek kısa süreli 429 alır (`Retry-After: 1`). Aynı ağdaki farklı kullanıcıların girişleri birbirini kilitlemez.
- **Açık karar (SRS FR-02):** SRS 1 saatlik access + 7 günlük refresh token istiyor; şu an 8 saatlik tek token var. Ön yüzle birlikte karar verilecek.

## 3. Yetkilendirme (RBAC, #44)

- `authorize('izin')` middleware'i rolün izinlerini **her istekte** `roles.permissions` (JSONB) alanından okur.
  Rol değişikliği kullanıcının mevcut token'ıyla hemen geçerli olur; silinmiş kullanıcının token'ı 401 alır.
- Kullanılan izinler (seed): `user:manage` (kullanıcı listesi/ekleme/rol), `project:create`, `project:update`
  (güncelleme ve üye ekleme/çıkarma), `project:delete`.
- Görünürlük: `project:update` iznine sahip rol (Yönetici) tüm projeleri görür; diğerleri yalnız üyesi olduklarını.
  Üye olmayan kullanıcı proje detayında **404** alır (projenin varlığı sızdırılmaz).
- Projeyi oluşturan, projenin sahibi (`owner_id`) ve üyesi olur.
- Tarihler `YYYY-AA-GG` metni olarak döner (saat dilimi kayması yok); istekteki boş metin `null` sayılır.
- Görevler (#51, #47 Karar 9–13): projenin her üyesi görev oluşturur ve durumu değiştirir. Ekip Üyesi yalnız kendine
  atayabilir (atama gönderilmezse kendisine atanır) ve yalnız kendisine atanmış görevin diğer alanlarını düzenler;
  atama değiştirme ve silme Yönetici'dedir (aksi 403). Başlık en fazla 150 karakter; tür `Task`/`Bug`/`Feature`
  (varsayılan `Task`). Üye olmayan görev, yorum ve geçmiş uçlarında **404** alır.
- Dosyalar (#58, FR-13/14): izinli uzantılar `.pdf .png .jpg .jpeg .docx .xlsx .zip`; içerik bayt imzasıyla
  doğrulanır, uyuşmazsa 400. 10 MB üstü 413. Dosya diskte UUID anahtarla (`UPLOAD_DIR`) saklanır, statik olarak
  sunulmaz. Üye olmayan dosya uçlarında **403** alır (FR-14.2).

## 4. Girdi doğrulama ve güvenlik kontrolleri (#72)

| Kontrol | Kural |
|---|---|
| Gövde | En fazla 1 MB JSON; nesne olmayan gövde 400. Bilinmeyen alanlar yok sayılır. |
| Kimlikler (`:id`, `userId`, `assignee_id`, `taskId`) | 1 – 2147483647 arası tam sayı; aksi 400. |
| Tarihler | `YYYY-AA-GG`, takvimde var olan gün (`2026-02-30` → 400), yıl 0001 – 9999 (`0000-01-01` → 400). |
| Metin alanları | Başta/sonda boşluk kırpılır; ad 150, açıklama/yorum 5000, e-posta 100 karakter sınırı. |
| VT hataları | Doğrulamadan kaçan veri hatası (SQLSTATE 22xxx) 400, ilişkili kaydın arada silinmesi (23503) 409 döner; ayrıntı istemciye gönderilmez. |
| Yetki | Her istekte rol izinleri VT'den okunur; üye olmayan proje kaynakları 404 (dosyalar 403). Yazar/sahip alanları istemciden alınmaz. |
| Giriş | Yalnız 401 sayan, IP + e-posta anahtarlı deneme sınırı (§2). |
| Dosya | Uzantı izin listesi + bayt imzası, UUID ile saklama, statik sunum yok (§3). |

## 5. Uç noktalar

✅ uygulandı (21/21)

| Yöntem | Yol | Açıklama | Durum |
|---|---|---|---|
| GET | `/api/health` | Servis + VT durumu | ✅ |
| POST | `/api/auth/register` | Kayıt (varsayılan rol: Ekip Üyesi) | ✅ #37 |
| POST | `/api/auth/login` | Giriş | ✅ #37 |
| GET | `/api/auth/me` | Oturumdaki kullanıcı | ✅ #37 |
| GET | `/api/users` | Kullanıcı listesi (Yönetici) | ✅ #37, #44 |
| POST | `/api/users` | Kullanıcı ekle, rol verilebilir (Yönetici) | ✅ #44 |
| GET | `/api/users/:id` | Kullanıcı detayı (Yönetici herkesi; Ekip Üyesi yalnızca kendini, diğerleri 403) | ✅ #37, #110 |
| PATCH | `/api/users/:id/role` | Rol ata (Yönetici; kendi rolü değiştirilemez) | ✅ #44 |
| GET/POST | `/api/projects` | Projeler (Yönetici tümü, Ekip Üyesi üyesi olduğu) / proje oluştur (Yönetici) | ✅ #44 |
| GET/PATCH/DELETE | `/api/projects/:id` | Proje detay + üyeler / güncelle / sil (Yönetici) | ✅ #44 |
| POST | `/api/projects/:id/members` | Üye ekle (Yönetici) | ✅ #44 |
| DELETE | `/api/projects/:id/members/:userId` | Üye çıkar (Yönetici) | ✅ #44 |
| GET/POST | `/api/projects/:id/tasks` | Görevler (`status`, `priority`, `type`, `assigneeId`, `from`/`to` filtreleri) / oluştur (projenin her üyesi) | ✅ #51 |
| PATCH/DELETE | `/api/tasks/:id` | Görev güncelle (durum → geçmiş kaydı, aynı transaction) / sil (Yönetici) | ✅ #51 |
| GET | `/api/tasks/:id/history` | Durum geçmişi, kronolojik (Karar 12) | ✅ #51 |
| GET/POST | `/api/tasks/:id/comments` | Yorumlar, kronolojik / ekle (yazar sunucuda belirlenir) | ✅ #51 |
| GET/POST | `/api/projects/:id/files` | Dosyalar (`?taskId=`) / yükle (multipart `file`, isteğe bağlı `task_id`; en fazla 10 MB) | ✅ #58 |
| GET | `/api/files/:id/download` | İndir (yalnız proje üyeleri ve Yönetici, `attachment`) | ✅ #58 |
| GET | `/api/projects/:id/reports/progress` | İlerleme %, durum dağılımı, geciken, kişi bazlı tamamlama (proje üyeleri ve Yönetici) | ✅ #65 |
| GET | `/api/projects/:id/reports/range?from=&to=` | Tarih aralıklı ilerleme: oluşturulan / tamamlanan görev (iki uç dahil, YYYY-AA-GG; 14 Kasım kararıyla `periodic` yerine) | ✅ #65 |

İstek/yanıt örnekleri ve şemalar için Swagger UI'a bakın.

## 6. Örnek istekler

```bash
# Giriş
curl -s -X POST http://localhost:5000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"hakan@sektech.com","password":"Password123!"}'

# Oturumdaki kullanıcı
curl -s http://localhost:5000/api/auth/me -H "Authorization: Bearer <token>"
```
