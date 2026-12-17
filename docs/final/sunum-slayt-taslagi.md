# SEK TECH — Sunum slaytları metin taslağı

**Kart:** #70 · **Tarih:** 29 Kasım 2026 · **Durum:** İnceleme taslağı, prova yapılmadı

Bu içerik düzenlenebilir slayt metnidir; PPTX/PDF teslimi sayılmaz. Ürün [sunum kurgusu](../urun/62-rapor-kabul-ve-sunum-kurgusu.md) ve [sunum akışı](../frontend/sunum-akisi.md) ile birlikte gözden geçirilmeli. PR #152’nin yeni akışı henüz birleşmemiştir; konuşmacılar ve süreler ekipçe teyit edilecek.

## Slayt 1 — Problem

Dağınık görev, dosya ve durum takibi ekip görünürlüğünü zorlaştırır. Hedef kitle küçük ve orta yazılım ekipleridir. Ölçülmemiş zaman kazancı veya müşteri başarı oranı verilmez.

## Slayt 2 — Çözüm ve kapsam

Proje/rol, görev/Kanban, takvim/salt okunur Gantt, dosya, üç temel rapor. Günlük/haftalık/aylık ayrı raporlar ve Gantt düzenleme dönem sonrası kapsamdır.

## Slayt 3 — Mimari

React/TypeScript → Express → PostgreSQL. JWT, proje üyeliği/yetki kontrolü, doğrulama ve dosya saklama. Konuşma metni ve olası sorular: [mimari anlatımı](mimari-anlatimi.md) (#79); gerekçeler: [teknoloji notu](../backend/teknoloji-notu-ve-mimari.md).

## Slayt 4 — Demo başlangıcı

Yönetici ve ekip üyesi ayrımı, proje/görev ve Kanban akışı. Sunum öncesi sabit demo verisi, rol hesapları ve sürüm SHA’sı doğrulanacak; demo gizli değer içermeyecek.

## Slayt 5 — Takvim ve dosya

Görev tarihlerini salt okunur çizelgede göster; dosya yükleme/indirme ve yetki sınırını anlat. Yayın ortamı/prova kanıtı yokken canlı başarı iddia etme.

## Slayt 6 — Üç rapor türü

Proje ilerleme, kişi kırılımı, tarih aralığı. Kabul örneği: 10 görev / 4 Done = %40. Bu değer örnek veri hesabıdır, projenin gerçek ilerleme yüzdesi değildir. R-01–R-07 canlı koşu ve PR #151 birleşmesi ön koşuldur.

## Slayt 7 — Kalite ve kanıt

22 Kasım v0.5 tarihsel [kapsam kaydını](../test/kapsam-raporu.md) göster; güncel RC sonucu yerine kullanma. Test Raporu v1 (#145) ve yeni rapor doğruluğu (#144) henüz açık; sonuçlar onaylı sürümle güncellenecek.

## Slayt 8 — Teslim takvimi ve riskler

29 Kasım özellik dondurma, 3 Aralık RC, 7 Aralık final. Açık rapor ekranı/SQL-yedekleme, canlı UAT, dağıtım/geri yükleme ve PDF karşılaştırması eksikleri açıklanacak. Final onayı henüz verilmedi.

## Prova ve sonlandırma

Konuşmacı/süre dağılımı; çalışan sürüm; veri hazırlığı; ağ yoksa yedek gösterim; okunabilir ekran görüntüleri; ürün sahibi onayı ve PDF/PPTX dışa aktarımı bekleniyor. Hazırlanmamış kanıtlar slayta başarı olarak eklenmeyecek.
