# Haftalık kayıtlar ve uygulama raporları

14 Aralık 2026 • Mert Yanık • #56, #63 • [Uygulama sürümü](https://github.com/Utkuuzun14/proje-yonetim-sistemi/commit/921621f8085101d7328e41e0c3865c1a55bf7084) • [Ham HTTP durumları ve yanıtlar](rapor-api-14-aralik.json) • [Chromium ekranı](ekranlar/07.png)

## Sonuç

Etkinlik Sitesi’nde **4/10 görev tamamlandı**. Ekip raporları kod, belge, test ve onayların GitHub kayıtlarını izliyor. Bir PR birden fazla göreve dokunabilir. Demo görevleriyle kartlar arasında ortak kimlik yok. Bu nedenle %40 yalnızca örnek projenin anlık ilerlemesidir.

### Haftalara göre karşılaştırma

İki sayı sırasıyla oluşturulan ve Done durumuna geçen farklı görevleri gösterir. Beklentiyi [#159 betiğindeki](../../database/demo-veri.sql) açılış ve bitiş günlerini 14 Aralık’tan geri sayarak hesapladım. Açılışlar 23, 24, 30 Kasım ve 1, 2, 3, 5, 8, 9, 11 Aralık. Bitişler 3, 8, 10, 13 Aralık.

| Haftalık kayıt | GitHub kapsamı | Beklenen | API |
|---|---|---|---|
| [#7](../sprints/rapor-07.md) 16–22 Kasım | #131 ve #132 teslim edildi. Örnek proje görevleri henüz başlamıyor. | 0 / 0 | 0 / 0 |
| [#8](../sprints/rapor-08.md) 23–29 Kasım | #138 ve #147 birleşti. Bu işlemler demo görevlerini kapatmıyor. | 2 / 0 | 2 / 0 |
| [#9](../sprints/rapor-09.md) 30 Kasım–6 Aralık | #161 ve #166 dahil stabilizasyon kaydı. İlk demo görevi 3 Aralık’ta bitti. | 5 / 1 | 5 / 1 |
| [#10](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/0053c0fb4e70ef84454f5f114a93dadf65764186/docs/sprints/rapor-10.md) 7–12 Aralık | #172 ve #145 birleşti. İki bitişle sayı eşitliği tesadüfi. 13 Aralık bu haftaya girmiyor. | 3 / 2 | 3 / 2 |

### Sınır kontrolleri

| Kontrol | Beklenen | Gerçek |
|---|---|---|
| Proje 3, yapılacak / süren / biten | 3 / 3 / 4, %40 | 3 / 3 / 4, %40 |
| Utku / Buğra | Her biri 2/5, %40. Geciken 2 ve 1 | 2/5 ve 2/5, geciken 2 ve 1 |
| Gecikme | Bugünden önce vadeli açık işler, Done hariç | 3 |
| Proje 2, boş | 0 görev, %0, üyeler sıfır | 0 görev, %0, iki üye sıfır |
| 8–14 Aralık | 3 / 3 | 3 / 3 |
| 8–8 Aralık, iki uç dahil | 1 / 1 | 1 / 1 |
| 14–8 Aralık, ters | HTTP 400 | 400 VALIDATION_ERROR |

[Depo sorgusu](../../server/src/modules/reports/reports.repository.js) oluşturma tarihini ve Done geçişi olan benzersiz görevleri ayrı sayar. Aynı görevin aralık içinde tekrar kapanması sayıyı artırmaz.

### Tekrar çalıştırma

Yalnızca boş, yalıtılmış bir test veritabanında çalıştır. Betik aynı adlı demo projesini yeniden kurar. Bu koşuda PostgreSQL 15 Alpine, proje kimlikleri 3 ve 2, CURRENT_DATE 2026-12-14 idi. Başka gün betik tarihleri kaydırır. Aynı karşılaştırma için sorgu sınırlarını da aynı gün sayısı kadar kaydır.

```bash
docker run -d --rm --name mert63 -p 127.0.0.1:55463:5432 -e POSTGRES_PASSWORD=localdemo postgres:15-alpine
until docker exec mert63 pg_isready -U postgres; do sleep 1; done
for i in database/{init.sql,migrations/00[234]*sql,seed.sql,demo-veri.sql}; do
  docker exec -i mert63 psql -q -v ON_ERROR_STOP=1 -U postgres < "$i" || exit 1
done
(cd server && npm ci && PORT=5143 DATABASE_URL=postgresql://postgres:localdemo@127.0.0.1:55463/postgres JWT_SECRET=$(openssl rand -hex 32) node src/server.js)
```

İkinci terminalde [README](../../README.md) demo yöneticisiyle POST /api/auth/login üzerinden geçici oturum al. TOKEN ortam değişkenini yerel olarak ayarla. Bu kayıtta Playwright APIRequestContext ile yapılan GET isteklerinin eşdeğeri aşağıda. Yanıt dosyasında oturum bilgisi yok.

```bash
api=http://localhost:5143/api/projects
for path in 3/reports/progress 2/reports/progress '3/reports/range?from=2026-12-08&to=2026-12-14'; do
  curl -sS -H "Authorization: Bearer $TOKEN" "$api/$path"
done
(cd client && npm ci && VITE_API_URL=http://localhost:5143/api npm run dev -- --host 127.0.0.1)
```

Diğer aralıklar için JSON anahtarlarındaki yolları kullan. Tarayıcıda Raporlar → Etkinlik Sitesi’ni aç. Bu karşılaştırma ürün sahibi onayı veya manuel Firefox D2 tekrarı yerine geçmez.
