# SEK TECH — Final Sunum İçeriği (7 Aralık 2026)

**Sorumlu:** Mert Yanık · **Kaynak:** [#77](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/77), [#70](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/70) · **Durum:** Slayt içeriği tamamlandı; ekip provası/nihai onay ayrıca bekleniyor.

## Slayt 1 — SEK TECH Proje Yönetim Platformu
Yazılım Proje Yönetimi | Sprint 0–8 | 7 kişilik ekip | 7 Aralık 2026.

## Slayt 2 — Problem / hedef
Görev, proje, yetki, dosya ve ilerleme bilgisinin dağınık araçlarda tutulması yerine tek akış. Hedef: küçük ve orta ölçekli yazılım ekipleri. Ölçülmemiş zaman tasarrufu iddiası yapılmaz.

## Slayt 3 — Mimari
React/TypeScript istemci → Express/Node API → PostgreSQL; JWT ve rol/proje üyeliği denetimleri sunucuda. Docker Compose, staging ve Docker'sız yedek demo seçenekleri. [Mimari kaynak](../backend/teknoloji-notu-ve-mimari.md); [PR #174](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/174) birleşirse 60 saniyelik konuşma metni ayrıca kullanılır.

## Slayt 4 — Kullanıcı ve rol yönetimi
Yönetici projeleri düzenler; Ekip Üyesi yalnızca üyelik/yetki kapsamındaki işlemleri görür. UI gizlemesi yanında sunucu tarafı 403/404 sınırları. Canlı demoda iki rol karşılaştırılır.

## Slayt 5 — Görev, Kanban ve zaman çizelgesi
Görev oluşturma/atama, üç Kanban durumu (To Do, In Progress, Done), yorumlar ve durum geçmişi. Takvim ve salt okunur Gantt görünümü. Planlanmış gerçek Gantt düzenleme yeteneği varmış gibi gösterilmez.

## Slayt 6 — Dosya yönetimi
Proje bağlamında dosya yükleme/indirme, dosya türü/boyut kısıtları, üyelik erişim kontrolü. Dosya silme uç noktasının varlığı, kaynakta teyit edilmeden söylenmez.

## Slayt 7 — Raporlama ve demo verisi
Proje ilerlemesi, kişi kırılımı ve tarih aralığı özetleri. [PR #159](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/159) demo betiğindeki örnek: **10 görev / 4 Done = %40**, 3 geciken. Bu rakamlar gerçek ekip performansını değil **demo verisini** gösterir.

## Slayt 8 — Testler ve kabul
[22 Kasım v0.5 kapsam kaydı](../test/kapsam-raporu.md): 215 sunucu, 92 istemci, 20 E2E; tarihsel ölçümdür. [PR #145](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/145) son Test Raporu ve [PR #172](https://github.com/Utkuuzun14/proje-yonetim-sistemi/pull/172) UAT kanıtı henüz incelemede; en son onaylı rakamlar prova öncesi güncellenir.

## Slayt 9 — Güvenlik / işletim
JWT doğrulama, yetki izolasyonu, dosya sınırları, giriş sınırlayıcı (#166), staging + geri yükleme provası (#162), Docker'sız yedek demo (#163). Üretim ortamı onayı ve son RC kanıtı ayrıca gerekir.

## Slayt 10 — Sprint süreci ve teslim
0–8 sprint; raporlar, karar tutanakları, GitHub issue/PR/CI takibi. [Teslim paketi](teslim-paketi-2026.md), [#61](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61) freeze kararı, [#75](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/75) v1.0 ve prova kapıları. Hakan/Utku/ürün sahibi onaylarıyla nihai teslim yapılır.

## Canlı sunum akışı ve prova
**Önerilen 10 dakikalık akış:** 1 dk problem/ürün → 1 dk mimari/rol → 4 dk proje, Kanban, takvim ve dosya demosu → 2 dk üç rapor → 1 dk test/kalite → 1 dk sonuç/soru. Bu süre dağılımı bir **öneridir**, yapılmış prova iddiası değildir. Konuşmacılar, ekran kayıtları ve yedek kurulum prova sırasında netleştirilecek.

## Sunum öncesi açık noktalar
- [ ] #174 mimari kaynak bağlantısının birleşmesi.
- [ ] #145 test raporu ve #172 kabul kanıtlarının son durumu.
- [ ] #75 v1.0 onayı ve #76 iki prova kanıtı.
- [ ] #78 gerçek ekran görüntüleri, #80 demo videosu.
- [ ] PDF/PPTX çıktıları ve nihai ekip onayı.
