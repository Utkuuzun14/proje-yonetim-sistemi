# SEK TECH — Final doküman taslağı

**Sorumlu:** Mert Yanık · **Kart:** #63 · **Durum:** İncelemeye sunulan taslak, 29 Kasım 2026

## Amaç ve kapsam

Web tabanlı proje yönetimi: rol/proje, görev/Kanban, takvim/salt okunur Gantt, dosya ve üç temel rapor. Güncel kapsam ve takvim [#61 karar kaydındadır](https://github.com/Utkuuzun14/proje-yonetim-sistemi/issues/61#issuecomment-6879993253). M4 29 Kasım; RC 3 Aralık; final 7 Aralık. Yeni özellik yerine stabilizasyon esas alınır; freeze kapısının tüm koşullarının sağlandığı ayrıca doğrulanmalıdır.

## Mimari ve veri

[Katmanlı backend mimarisi](../backend/teknoloji-notu-ve-mimari.md), [SRS v1.1](../SEK_TECH_SRS_v1.1.md), [veritabanı şeması](../../database/init.sql). JWT ve yetki kontrolleri API katmanında uygulanır; görev sayılarından elde edilen raporlar ekip teslimatının kabul yüzdesi değildir.

## Kurulum ve işletim

[Repo kurulum yönergesi](../../README.md), [backend geliştirici yönergesi](../../server/README.md), [staging Compose](../../docker-compose.staging.yml). Staging yapılandırmasının bulunması canlı dağıtım, TLS veya yedekten dönüş provası yapıldığını kanıtlamaz. Ortam adresi, dağıtım sürümü, geri yükleme kanıtı ve işleten kişi finalde tamamlanacak; parola/token bu belgeye yazılmayacak.

## API ve kullanım

[API sözleşmesi](../backend/api-sozlesmesi.md), [OpenAPI](../../server/src/docs/openapi.yaml), [kullanıcı kılavuzu](../kilavuz.md). Raporlar progress ve range uç noktalarıyla sunulur; kişi kırılımı progress yanıtındadır. Ürün kabulü için [rapor UAT planı](../urun/62-rapor-kabul-ve-sunum-kurgusu.md) kullanılacak.

## Kalite kanıtları ve final kapıları

[Kapsam raporu](../test/kapsam-raporu.md), [regresyon listesi](../test/regresyon-listesi.md). Mevcut sonuçlar sürümleriyle birlikte okunmalı; sonraki değişiklikler için eski sonuçlar yeniden kullanılamaz.

| Final öncesi çıktı | Mevcut durum / gereken kanıt |
|---|---|
| Raporlama modülü karşılaştırması | Sabit veri seti, API/ekran çıktısı ve haftalık kayıt eşleştirmesiyle canlı koşu bekliyor (#63). |
| Test Raporu v1 | PR #145 açık; taslak final rapor sayılmaz. |
| Raporlama arayüzü / SQL-yedekleme | PR #151 / #153 açık; birleşme ve kabul doğrulanmalı. |
| Final doküman onayı | Kaynaklar derlendi; RC sürümü ve ürün sahibi onayı bekliyor. |
| Orijinal PDF raporlar | Rapor #7 ve #8 taslakları ortamda yok; kullanıcı sağlamalı. |

Bu taslak nihai teslim veya tüm kabul kriterlerinin sağlandığı beyanı değildir.
