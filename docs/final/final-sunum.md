# SEK TECH — Final Sunum İçeriği (21 Aralık 2026)

**Sorumlu:** Mert Yanık · **Kaynak:** [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77), [#70](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/70) · **Durum:** Slayt içeriği tamamlandı; ekip provası/nihai onay ayrıca bekleniyor.

## Slayt 1 — SEK TECH Proje Yönetim Platformu
Yazılım Proje Yönetimi | Sprint 0–8 | 7 kişilik ekip | güncel teslim hedefi 21 Aralık 2026.

## Slayt 2 — Problem / hedef
Görev, proje, yetki, dosya ve ilerleme bilgisinin dağınık araçlarda tutulması yerine tek akış. Hedef: küçük ve orta ölçekli yazılım ekipleri. Ölçülmemiş zaman tasarrufu iddiası yapılmaz.

## Slayt 3 — Mimari
React/TypeScript istemci → Express/Node API → PostgreSQL; JWT ve rol/proje üyeliği denetimleri sunucuda. Docker Compose, staging ve Docker'sız yedek demo seçenekleri. [Mimari kaynak](../backend/teknoloji-notu-ve-mimari.md); [PR #174](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/174) ile mimari anlatımı develop dalına eklendi.

## Slayt 4 — Kullanıcı ve rol yönetimi
Yönetici projeleri düzenler; Ekip Üyesi yalnızca üyelik/yetki kapsamındaki işlemleri görür. UI gizlemesi yanında sunucu tarafı 403/404 sınırları. Canlı demoda iki rol karşılaştırılır.

## Slayt 5 — Görev, Kanban ve zaman çizelgesi
Görev oluşturma/atama, üç Kanban durumu (To Do, In Progress, Done), yorumlar ve durum geçmişi. Takvim ve salt okunur Gantt görünümü. Planlanmış gerçek Gantt düzenleme yeteneği varmış gibi gösterilmez.

## Slayt 6 — Dosya yönetimi
Proje bağlamında dosya yükleme/indirme, dosya türü/boyut kısıtları, üyelik erişim kontrolü. Dosya silme uç noktasının varlığı, kaynakta teyit edilmeden söylenmez.

## Slayt 7 — Raporlama ve demo verisi
Proje ilerlemesi, kişi kırılımı ve tarih aralığı özetleri. [PR #159](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/159) demo betiğindeki örnek: **10 görev / 4 Done = %40**, 3 geciken. Bu rakamlar gerçek ekip performansını değil **demo verisini** gösterir.

## Slayt 8 — Testler ve kabul
14 Aralık 2026, develop `921621f` (#188 sonrası) — [CI 49336819583](https://github.com/Utkuuzun14/proje-yonetim-sistemi/actions/runs/49336819583) ve [#186 test raporu](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/186) **422/422** otomatik testi doğruluyor (289 Jest sunucu, 108 Vitest istemci, 25 Chromium E2E). Sunucu satır kapsamı %98,1. 7 todo ve manuel D2 tekrarı (#181) bu toplama dahil değil. #186 aynı sonucu yerelde de bildiriyor. 9 Aralık sürüm adayı `v1.0-rc1` (`a75a544`) 418/418 idi. #182 ile #171 kapandı.

## Slayt 9 — Güvenlik / işletim
JWT doğrulama, yetki izolasyonu, dosya sınırları, giriş sınırlayıcı (#166), staging + geri yükleme provası (#162), Docker'sız yedek demo (#163). 14 Aralık staging koşusu başarılı. Nihai sürüm onayı #75 kapsamında.

## Slayt 10 — Sprint süreci ve teslim
0–8 sprint; raporlar, karar tutanakları, GitHub issue/PR/CI takibi. [Teslim paketi](teslim-paketi-2026.md), [#61](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61) freeze kararı, [#75](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/75) v1.0 ve prova kapıları. Güncel ekip duyurusuna göre **15 Aralık kod dondurma, 21 Aralık final teslim** hedefidir; bu tarihler 7 Aralık'taki önceki hedeflerin yerine geçmiştir. Hakan/Utku/ürün sahibi onaylarıyla nihai teslim yapılır.

## Canlı sunum akışı ve prova
**Önerilen 10 dakikalık akış:** 1 dk problem/ürün → 1 dk mimari/rol → 4 dk proje, Kanban, takvim ve dosya demosu → 2 dk üç rapor → 1 dk test/kalite → 1 dk sonuç/soru. Bu süre dağılımı bir **öneridir**, yapılmış prova iddiası değildir. Konuşmacılar, ekran kayıtları ve yedek kurulum prova sırasında netleştirilecek.

## Sunum dosyaları ve açık işler
[Düzenlenebilir PPTX](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Demo videosu](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/921621f8085101d7328e41e0c3865c1a55bf7084/docs/final/demo-video.mp4) (#187, 00:05, 02:15, 00:25, 00:55, 01:35).

- [x] #145, #172, #173 ve #174 develop dalına alındı.
- [ ] Manuel D2 (#181), #186 incelemesi ve #78 ekran kanıtlarının teyidi.
- [ ] #75 sürüm onayı, #76 iki prova ve nihai ekip onayı.

[Konuşmacı notları ve ekran kaynakları](konusmaci-notlari.md) · [Mert’in iki dakikası](mert-raporlama.md) · [Altıncı ekran, yerel raporlar](ekranlar/07.png)
