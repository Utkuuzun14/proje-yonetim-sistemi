# Sunum: Kalite ve Test Süreci (#81) — taslak

| | |
|---|---|
| Kart | #81 · Sprint 8 · M6 |
| Sorumlu | Utku Uzun |
| Süre | ~2 dk (ortak 10 dakikalık akışta yeri Abdulkahhar ile netleşecek) |
| Durum | Sayılar `v1.0-rc1` RC koşusundan (6 Ara CI, 7 Ara yerel). 15 Aralık son koşusundan sonra tekrar kontrol edilir |

## Anlatım

1. **Yaklaşım (20 sn).** Her PR'da CI koşar: sunucu ve istemci testleri, sıfırdan Docker kurulumu, uçtan uca (E2E) testler. Yeşil olmadan ve bir ekip arkadaşı onaylamadan develop'a girilmez.
2. **Katmanlar (30 sn).** Toplam 417 otomatik test: sunucu 289, istemci 104, E2E 24, hepsi yeşil. Sunucu satır kapsamı %98,1. Manuel kontroller Chrome ve Firefox'ta. Rapor sayıları elle hesaplanmış sabit bir veri setiyle doğrulanır.
3. **Hata yönetimi (30 sn).** Dönem boyunca 11 hata kaydı açıldı, hepsi kapandı; RC'de açık hata yok. Her kaydın önem derecesi, düzelten PR'ı ve regresyon testi test raporunda.
4. **Örnek olay: giriş sınırı (30 sn).** Performans ölçümü, okul ağında eşzamanlı girişlerin herkesi kilitlediğini gösterdi (#146). Düzeltmesi, eşzamanlı yanlış parolaların sınırı aşmasına yol açtı (#164). İnceleme bulgusu zamanında paylaşılmadığı için bu develop'a girdi. Düzeltme (#166) artık otomatik testle korunuyor. **Ders:** inceleme bulgusu aynı gün PR'a yazılır.
5. **Sınırlar (10 sn).** Otomatik E2E yalnız Chromium'da (Firefox manuel kontrolle). Yük testi kapsam dışı; yanıt süreleri tek kullanıcıyla ölçüldü.

> #166 6 Aralık'ta birleşti; 4. madde olduğu gibi sunulabilir.

## Olası sorular

| Soru | Kısa yanıt |
|---|---|
| Kapsam neden %100 değil? | Kalan satırlar çoğunlukla hata dalları; hedef ≥ %90 |
| Yük altında ne olur? | Ölçülmedi. 10 eşzamanlı istemciyle, girişler hariç, p95 ≤ 84 ms (23 Kasım) |
| Kaba kuvvet saldırısı? | Hesap başına 5, IP başına toplam tavan; 15 dk kilit (#166 ile eşzamanlı istekler de sayılır) |

## Sunum sabahı smoke (21 Aralık, ~10 dk)

Sunum makinesinde, sunumdan en az 1 saat önce. Her satıra ✅ / ❌ ve saat yaz.

| # | Kontrol | Beklenen | Sonuç |
|---|---|---|---|
| 1 | Sürüm: `git describe --tags` | Teslim etiketi | |
| 2 | Sistemi kur: staging için `./scripts/staging-deploy.sh` (Windows: `.ps1`) | Dört adım ✅ | |
| 3 | Demo verisi bugünün tarihiyle yüklendi | Etkinlik Sitesi: 10 görev / %40 / 3 geciken | |
| 4 | Yönetici ve üye oturumları ayrı pencerelerde **önceden** açık | Sunumda yeniden giriş yok | |
| 5 | Görev oluştur, Kanban'da taşı, yenile | Kalıcı | |
| 6 | Yorum yaz, dosya yükle, indir | Aynı dosya | |
| 7 | Takvim, Gantt, Raporlar | Açılıyor, sayılar 3. satırla aynı | |
| 8 | Yedek plan hazır (`scripts/yedek-demo.ps1` ve video) | Açılıyor | |
| 9 | Deneme görevlerini temizlemek için demo betiğini yeniden çalıştır | 10 / %40 / 3 | |

Sunum ortamında E2E takımı **koşulmaz**: kullanıcı, proje ve dosya bırakır.
Giriş kilitlenirse: `docker restart sektech-staging-server` (sayaç bellekte).
