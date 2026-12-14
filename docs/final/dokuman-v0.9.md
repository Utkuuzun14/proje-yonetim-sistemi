# SEK TECH — Birleşik dokümantasyon v0.9 taslağı

**Kart:** #70 · **Hazırlayan:** Mert Yanık · **Tarih:** 29 Kasım 2026

Bu dosya mimari, kurulum, API ve kullanım kaynaklarını tek teslim akışında birleştiren inceleme taslağıdır. Sürüm etiketi ürünün RC veya üretim onayı değildir. PDF tasarımı, nihai ekran görüntüleri ve ürün sahibi onayı beklenir.

## 1. Ürün ve kapsam

Küçük/orta ekiplerde proje, rol, görev/Kanban, takvim/salt okunur Gantt, dosya ve raporlama. [SRS v1.1](../SEK_TECH_SRS_v1.1.md) gereksinim kaynağıdır. [#61 güncel kararı](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61#issuecomment-6879993253) üç rapor türünü, 29 Kasım freeze, 3 Aralık RC, 7 Aralık teslimini esas alır. Eski belgelerdeki tarihler bu kayıtla birlikte okunmalıdır.

## 2. Mimari ve veri akışı

React/TypeScript istemci → Express API → PostgreSQL. [Backend katmanları](../backend/teknoloji-notu-ve-mimari.md): route/controller/service/repository. JWT oturumu ve proje üyeliği/yetki kontrolleri API’dedir. [Şema](../../database/init.sql) ve [staging veri/işletim notları](../../database/devops-ciktilari.md) uygulama kaynaklarıdır. Yüklenen dosyaların veri kaydıyla fiziksel saklaması birlikte korunmalıdır.

## 3. Kurulum ve işletim

[README kurulumu](../../README.md), [Compose](../../docker-compose.yml), [staging Compose](../../docker-compose.staging.yml), [sunucu geliştirici yönergesi](../../server/README.md). Sıra: gerekli ortam yapılandırması → bağımlılık/servisler → veritabanı/migration → sağlık kontrolü → giriş/proje/görev/dosya smoke testi. Bu taslakta kurulum yeniden çalıştırılmadı. Geliştirme örnek parolaları üretim kimliği sayılmaz; gizli değerler dokümana konmaz. Yayın adresi, TLS, sürüm SHA’sı, yedek konumu ve geri yükleme kanıtı #73 kapsamında tamamlanmalıdır.

## 4. API

[API sözleşmesi](../backend/api-sozlesmesi.md) ve [OpenAPI](../../server/src/docs/openapi.yaml) uç noktalar için esas alınır. Raporlama:

| İşlev | Yol / anlam |
|---|---|
| Proje ve kişi kırılımı | GET /api/projects/:id/reports/progress; Done / toplam, boş projede %0 |
| Dönem özeti | GET /api/projects/:id/reports/range?from=YYYY-MM-DD&to=YYYY-MM-DD; iki uç dahil; Done’a geçen farklı görevler |

Dönemde Done olup sonra geri alınan görev dönem olay sayımında sayılır; kişi tablosu performans puanı değildir. Yetkisiz kullanıcıya veri sızdırmama ve geçersiz tarihte 400 kontrolü kabul kapısıdır.

## 5. Kullanım akışı

[Kullanıcı kılavuzu](../kilavuz.md): giriş → proje/üyelik → görev ve Kanban → takvim → dosya. Rapor ekranları için PR #151 henüz açık; arayüz birleşmeden bu akışın develop’ta çalıştığı söylenmez. Canlı kabul veri seti [rapor UAT planındadır](../urun/62-rapor-kabul-ve-sunum-kurgusu.md).

## 6. Test ve bilinen sınırlamalar

[Kapsam](../test/kapsam-raporu.md), [regresyon](../test/regresyon-listesi.md), [MVP UAT](../urun/48-mvp-uat-ve-ara-demo.md). Tarihsel testler yeni sürümün sonucu olarak sunulmaz. PR #144 rapor doğruluğu ve PR #145 Test Raporu v1 açık; #62’de canlı R-01–R-07 bekliyor. PR #153 yedekleme işi ve #154 sınırlayıcı düzeltmesi incelemede.

## 7. Teslim kontrolü

| Çıktı | Durum |
|---|---|
| Mimari/kurulum/API/kılavuz derlemesi | Bu taslakta kaynaklarıyla birleştirildi; inceleme bekliyor |
| Rapor #7/#8 PDF karşılaştırması | Dosyalar ortamda bulunmadı |
| Raporlama çıktı karşılaştırması | Canlı veri/ekran kanıtı eksik (#63) |
| Slayt | [Metin taslağı](sunum-slayt-taslagi.md); PDF/PPTX üretimi veya prova iddiası yok |
| RC ve final | Güncel SHA’da regresyon, UAT, dağıtım/geri yükleme, onay ve sunum provası bekliyor |

Yeni özellik eklenmez; freeze kapsamını etkileyen açık PR kararını Hakan vermelidir. Bu belge tüm kriterlerin karşılandığını iddia etmez.

## 14 Aralık eki

Yukarıdaki durum tablosu ilk taslağa aittir. [Canlı karşılaştırma](rapor-dogrulama.md), [PowerPoint](final-sunum.pptx), [PDF](final-sunum.pdf) ve [konuşma planı](konusmaci-notlari.md) #178 dalındadır. #156 ile birleşen v0.9 bir taslaktır. Eski PDF asıllarıyla karşılaştırma ve nihai ekip onayı doğrulanmadı.
