# SEK TECH • Proje Yönetim Platformu V2

21 Aralık 2026 • Yazılım Proje Yönetimi • Mert Yanık

[PowerPoint](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Demo](demo-video.mp4) · [Konuşmacılar](konusmaci-notlari.md) · [Mert](mert-raporlama.md) · [Kontrol](sunum-kalite-kontrol.md)

## 1. YAZILIM PROJE YÖNETİMİ FİNAL SUNUMU

- 21 Aralık 2026
- SEK TECH
- Proje Yönetim Platformu
- Planlamadan teslimata, ekipler için bütünleşik proje yönetimi.
- Etkinlik Sitesi    /    Kanban panosu

## 2. Bir işin son durumunu nereden öğreniriz?

- Örnek senaryo    /    Etkinlik Sitesi projesinde bilet kontrolü
- Ekipteki sorun
- SEK TECH’te karşılığı
- Görevler farklı listelerde
- Kanban kartı işin durumunu gösterir.
- İşin sahibi belirsiz
- Kartta sorumlu ve son tarih görünür.
- Kararlar mesajlarda kayboluyor
- Yorumlar görevin yanında kalır.
- Dosyalar farklı klasörlerde
- Ekip dosyayı proje içinde paylaşır.
- Gecikmeler geç fark ediliyor
- Rapor, süresi geçen açık işleri sayar.

## 3. Beş modül aynı proje kaydını kullanıyor

- Hedef kullanıcılar    /    Küçük ve orta ölçekli yazılım ekipleri
- Kullanıcı ve rol
- Proje ve görev
- Takvim ve Gantt
- Dosya paylaşımı
- Raporlama ve analiz
- Bir bilet için QR kodu gerekiyor.
- Yönetici işi Buğra’ya atar. Ekip tarihi takvimde görür, dosyayı projeye ekler ve görevdeki değişikliği rapordan izler.

## 4. Yedi kişilik ekipte sorumluluk paylaşımı

- Görev dağılımı ve ekip kayıtları
- Ekip üyesi
- Rol
- Temel katkı
- Hakan Koço
- Proje yöneticisi
- Takvim, kapsam ve sürüm kararları
- Abdulkahhar Türkoğlu
- Ürün sahibi
- Gereksinimler, arayüz taslağı ve kabul
- Ümit Efe Özkaleli
- Arayüz geliştiricisi
- Kanban, üyelik ve rapor ekranları
- Mustafa Şahin
- Sunucu geliştiricisi
- REST API, yetkiler ve OpenAPI
- Buğra Durmuş
- Veritabanı ve DevOps
- Şema, dağıtım ve geri yükleme
- Utku Uzun
- Test ve CI sorumlusu
- Regresyon, tarayıcı testleri ve CI
- Mert Yanık
- Raporlama sorumlusu
- Haftalık raporlar, tutanaklar ve sunum

## 5. MVP gecikince teslim planı değişti

- İlk yol haritası    /    5 Ekim–6 Aralık 2026, dokuz sprint
- Aşama
- İlk hedef
- Gerçekleşen adım veya yeni hedef
- Sprint 0–2
- 5–25 Ekim
- Gereksinimler, mimari ve altyapı
- Sprint 4 • MVP
- 8 Kasım
- 22 Kasım v0.5 birleşmesi, 23 Kasım kabul
- Sprint 6 • Kapsam
- 22 Kasım
- 29 Kasım özellik dondurma
- Sürüm adayı
- 29 Kasım
- 9 Aralık v1.0-rc1
- Sprint 8 • Final
- 7 Aralık
- 21 Aralık teslim hedefi
- 14 Ara  /  Test geçti
- 15 Ara  /  Dondurma planı
- 16 Ara  /  Prova planı
- 21 Ara  /  Final hedefi

## 6. Bir üyelik talebinin GitHub’daki yolculuğu

- GitHub kaydı    /    #185 incelemesi, kontroller ve birleşme
- Karar 16
- Kart #179
- PR #185
- İnceleme
- CI ve staging
- GitHub kaydı
- Sorumlu
- Doğrulanmış sonuç
- #179 • Görev
- Ümit Efe Özkaleli
- Üyelik ekranı, kart kapalı
- #185 • İnceleme
- Utku Uzun
- Onay, başarılı CI ve staging
- 7d74cd8 • develop
- 14 Aralık
- Ekip değişikliği develop dalına aldı
- Haftalık planı GitHub Projects’te izledik. Tamamlanma ölçütleri arasında ürün sahibinin kabulü de var. Manuel D2 kontrolü hâlâ açık.

## 7. Erişim kararını sunucu veriyor

- Sistem mimarisi ve veri akışı
- Kullanıcı
- React + TypeScript
- Node.js + Express
- PostgreSQL
- İşlem
- Üye ekler ve görev atar.
- İstemci
- Form verisini REST isteğine dönüştürür.
- API
- JWT, rol ve proje üyeliğini denetler.
- Kayıt
- Üyelik ilişkisini ve görev geçmişini saklar.
- OpenAPI istek biçimini tanımlar. Dosyalar diskte, dosya bilgileri PostgreSQL’de tutulur.

## 8. Projeye kimlerin katılacağını yönetici seçer

- Üyelik ekranı    /    #185, 14 Aralık
- 01   Projeyi aç
- Yönetici hesabıyla giriş yap ve bir prova projesi oluştur.
- 02   Üyeyi seç
- Üye ekle ile kişiyi seç. Yeni isim proje listesinde görünür.
- 03   Erişimi kaldır
- Çıkar işlemi proje üyeliğini sonlandırır.

## 9. Görev kartı ile zaman çizelgesi aynı işi izler

- Gantt salt okunur. Tarihleri görev formundan değiştiriyoruz.
- Görevi ata, kartı taşı ve yorumu ekle.
- Takvim ve Gantt
- Durum geçmişi her geçişi saklar.

## 10. On görevden dördü tamamlandı, üçü gecikti

- Etkinlik Sitesi    /    #159 demo verisi    •    8–14 Aralık 2026    •    Ekip performansı ölçümü değildir.
- 10
- görev
- 4
- tamamlanan
- %40
- ilerleme
- 3
- geciken
- Utku ve Buğra ikişer iş bitirdi. Geciken görev sayıları iki ve bir.
- Ekip PDF’yi projede paylaşır. Son yedi günde üç görev açıldı, üçü tamamlandı.

## 11. Çalıştırılan tüm otomatik testler geçti

- CI 49336819583    /    develop 921621f    /    14 Aralık 2026
- 422 / 422
- başarılı otomatik test
- %98,1
- sunucu satır kapsamı
- Yedi planlı test toplamın dışında. Firefox’ta üye ekleme adımının manuel tekrarı bekliyor.

## 12. Yetki kontrolü her istekte tekrarlanır

- Staging dağıtımı ve geri yükleme kontrolü    /    14 Aralık
- Giriş
- İstek
- Proje erişimi
- Dosya erişimi
- bcrypt ve deneme sınırı
- JWT ve girdi kontrolü
- Rol ve üyelik denetimi
- İndirme izni kontrolü
- Dağıtım ve geri dönüş
- CI kontrolleri
- Docker Compose
- Staging
- Geri yükleme provası
- Ekip React Router’ı 7.18.5’e güncelledi. Canlı demo için yerel kurulum ve MP4 hazır.

## 13. Kapsamı dondurduk, üyelik için istisna açtık

- 9 Aralık    /    Karar 16’nın GitHub kaydı
- Risk
- Karar
- Uygulama
- 14 Aralık durumu
- Eksik üyelik akışı
- Karar 16 ile sınırlı istisna
- #185 • Ekle ve çıkar
- Birleşti
- Yönlendirme açığı
- Sürüm yükseltme
- #188 • 7.18.5
- CI ve staging geçti
- Demo kesintisi
- Yerel oynatma
- #187 • MP4
- 2 dk 25 sn kayıt hazır
- Kabulde eksik adım
- D2’yi tekrar çalıştır
- #181 • Firefox
- Manuel teyit açık
- Ekibin ilk kararı 29 Kasım’da yeni özellikleri durdurmaktı. İstisna mevcut üyelik API’sini kullandı.

## 14. Sürüm adayı hazır, nihai onay bekliyor

- Sürüm kararı ve prova kayıtları    /    #75
- 5
- ürün modülü
- 9
- sprint (0–8)
- 10
- haftalık rapor
- Teslim alanı
- Ekip çıktıları
- Çalışan ürün
- Uygulama, OpenAPI sözleşmesi, mimari ve kullanım kılavuzu
- Proje kayıtları
- Haftalık raporlar 1–10, karar tutanakları ve test raporları
- Sunum
- Düzenlenebilir sunum, PDF, konuşmacı notları ve MP4
- 9 Aralık’ta v1.0-rc1 çıktı. Nihai v1.0 etiketi ve prova kayıtları bekleniyor.

## 15. CANLI DEMO VE SORULAR

- Çevrimdışı video    /    ZIP’i açın ve aynı klasördeki demo-video.mp4 dosyasını oynatın.
- SEK TECH
- Planladık. Geliştirdik. Test ettik.
- Canlı demo ve sorular
- GitHub deposunu aç
- Herkese açık depo
- Yerel MP4’ü aç
- Ekler dizini

## 16. Veri modeli • Sekiz ilişkili tablo

- PostgreSQL şeması    /    Temel ilişkiler, ok yönünde birden çoğa
- roles
- users
- project_members
- projects
- tasks
- files
- comments
- task_status_history
- Üyelik tablosu kullanıcıyla projeyi eşler. Dosyanın görev bağlantısı isteğe bağlıdır.

## 17. API • Bir görev için hangi istekler yapılır?

- OpenAPI sözleşmesi    /    Seçili uç noktalar
- Yöntem
- Yol
- İşlem
- POST
- /api/auth/login
- Oturum aç
- POST
- /api/projects/{id}/members
- Üye ekle
- POST
- /api/projects/{id}/tasks
- Görev oluştur
- GET
- /api/tasks/{id}/history
- Durum geçmişini oku
- GET
- /api/files/{id}/download
- Dosyayı indir
- GET
- /api/projects/{id}/reports/progress
- Proje ve üye özetini al
- GET
- /api/projects/{id}/reports/range
- Tarih aralığını sorgula

## 18. Gereksinimden doğrulama kanıtına

- SRS v1.1    /    Seçili gereksinimler ve kontrol yöntemleri
- SRS
- Ürün davranışı
- Kanıt veya kontrol
- FR-03, 05
- Rol ve proje üyeliği
- Üyelik E2E geçti. Manuel D2 açık.
- FR-07, 08, 10
- Kanban ve durum geçmişi
- Kartı taşı, geçmişte geçişi kontrol et.
- FR-11, 12
- Takvim ve Gantt
- Görev tarihlerini iki görünümde karşılaştır.
- FR-13, 14
- Dosya yükleme ve erişim
- Yükleme, indirme ve yetkisiz erişim testi
- FR-16, 17
- Proje ve kişi oranları
- 10 görev, 4 bitiş, iki kişide 2/5
- FR-18, 19
- Trend ve dışa aktarım
- Tam kapsam için kabul iddiası yok.

## 19. Kapsam • Sunucu kodunun hangi kısmı çalıştı?

- 14 Aralık    /    Jest kapsam tablosu, CI 49336819583
- Ölçü birimi yüzde
- Sunucu
- 289 test geçti. Yedi todo, başarılı testlere dahil değil.
- İstemci
- 108 test, 11 dosya. Kod denetimi ve derleme geçti.
- Chromium
- 25 uçtan uca test geçti. Firefox ayrı kontrol edilir.

## 20. Sprint planı ve teslim kayıtları

- MVP kabulü 23 Kasım. Ek hafta Rapor 10’da, Sprint 9 olarak sayılmadı.
- Sprint
- Planlanan dönem
- Çalışma alanı ve kayıt
- 0
- 5–11 Ekim
- Proje başlangıcı ve gereksinimler • Rapor 1
- 1
- 12–18 Ekim
- Sistem tasarımı ve gereksinim belgesi • Rapor 2
- 2
- 19–25 Ekim
- Arayüz tasarımı ve altyapı • Rapor 3
- 3
- 26 Ekim–1 Kasım
- Rol ve proje yönetimi • Rapor 4
- 4
- 2–8 Kasım
- Kanban ve MVP planı • 8 Kasım demosu teyitsiz
- 5
- 9–15 Kasım
- Takvim, Gantt ve dosyalar • Rapor 6
- 6
- 16–22 Kasım
- Toparlanma haftası ve v0.5 birleşmesi • Rapor 7
- 7
- 23–29 Kasım
- Raporlama ve özellik dondurma • Rapor 8
- 8
- 30 Kasım–6 Aralık
- Stabilizasyon ve teslim hazırlığı • Rapor 9

## 21. Ekip katkıları • Kayda doğrudan erişim

- Kaynaklar    /    README ekip tablosu ve bağlantılı GitHub kayıtları
- Ekip üyesi
- Katkı
- GitHub kaydı
- Hakan Koço
- Kapsam istisnası ve sürüm kararı
- #168 • Karar 16
- Abdulkahhar Türkoğlu
- Kabul senaryoları ve demo akışı
- #172 • UAT
- Ümit Efe Özkaleli
- Projeye üye ekleme ve çıkarma
- #185 • Arayüz
- Mustafa Şahin
- Katmanlar ve API anlatımı
- #174 • Mimari
- Buğra Durmuş
- Görev geçmişinde kişi adları
- #182 • Düzeltme
- Utku Uzun
- Entegre koşu ve test raporu
- #186 • Rapor
- Mert Yanık
- Haftalık ekler ve sunum
- #178 • Teslim

## 22. Risk kaydı • Hangi durumda ne yapacağız?

- Canlı demo kesilirse yerel kayda geçin. 01:45 rapor ekranını açar.
- Tetikleyici
- İlk işlem
- Kontrol noktası
- Yeni özellik isteği
- Kapsam kararını kaydet
- İstisna için #168 örneği
- Güvenlik uyarısı
- Paketi ve sürümü doğrula
- Yama #188 ve entegre CI
- Üye ekleme başarısız
- Tarayıcı ve adımı kaydet
- Manuel D2 • #181
- Demo kesintisi
- Yerel MP4’e geç
- 00:25 üye, 00:55 pano
- Veri kaybı
- Geri yükleme prosedürünü izle
- Staging provası #162
- Etiket kararı açık
- Aday sürümü belirt
- #75 teyidi olmadan v1.0 deme

## 23. Sınırlar • Rakamları nasıl yorumlamalıyız?

- Örnek proje    /    Etkinlik Sitesi, 14 Aralık’ta kurulan #159 verisi
- 8–14 Aralık’ta üç görev bitti. Dördüncü görev 3 Aralık’ta tamamlandığı için bu aralığın dışında.
- Gantt
- Çizelge salt okunur. Tarihler görev formunda düzenlenir.
- Kişi yüzdesi
- Görev sayısı eforu veya işin zorluğunu ölçmez.
- GitHub kayıtları
- Raporlar ekip teslimlerini izler. Demo oranı bu kartların kapanış oranı değildir.

## 24. Kullanıcı kabulü • Manuel D2 hâlâ açık

- Manuel kontrol ve tarayıcı takibi    /    #181
- Tarih
- Kanıt
- Sonuç
- 23 Kasım
- MVP kullanıcı kabulü
- 7/7 senaryo geçti.
- 5 Aralık
- Rapor UAT, R-01–R-07
- 7/7 senaryo geçti.
- 9 Aralık
- Firefox 142.0.1
- İlk kontrol kaydı #172’ye eklendi.
- 14 Aralık
- Chromium E2E
- Üye ekleme testi geçti.
- Bekleyen
- Firefox D2 tekrarı
- Üye ekleme adımında manuel teyit gerekiyor.

## 25. Kurulum • Sunum bilgisayarında üç seçenek

- Kurulum ve demo yönergesi    /    README
- 01    Docker Compose
- README’deki ortam ayarlarını yapın. Depo kökünde docker compose up --build çalıştırın. Sağlık kontrolünü ve örnek proje erişimini doğrulayın.
- 02    Docker olmadan yerel demo
- Node.js ve PostgreSQL ile scripts/yedek-demo.ps1 yönergesini izleyin. Örnek veriyi yalnızca ayrı bir prova veritabanına kurun.
- 03    Bağlantısız gösterim
- ZIP’i tamamen açın. demo-video.mp4 dosyasını yerel oynatıcıda başlatın. Raporlar için 01:45’e atlayın. PDF aynı klasörde.

## 26. Kaynaklar ve soru-cevap dizini

- Ana sunumun kapanışına dön
- 16   Veritabanı
- 17   API
- 18   Gereksinimler
- 19   Test kapsamı
- 20   Sprintler
- 21   Ekip
- 22   Risk kaydı
- 23   Sınırlar
- 24   Kabul
- 25   Kurulum
- Yol haritası
- Kaynak kod ve README
- CI ve test günlükleri
- Sunum • #178
- Rapor 10 • #189
