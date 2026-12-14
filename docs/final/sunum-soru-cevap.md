# Soru-cevap • 21 Aralık 2026

PowerPoint sunum modunda slayt numarasını yazıp Enter’a basın. 15’teki **Ekler dizini** 26’ya gider. PDF’de sayfa numaraları aynıdır. Sorular 10 dakikalık anlatımın dışındadır.

## Hakan Koço • Kapsam ve yönetim

**MVP tarihi neden değişti?** 8 Kasım ilk plandı. Görev ve dosya entegrasyonu sonraki haftalara sarktı. v0.5 birleşmesini 22 Kasım, kabulü 23 Kasım olarak izledik. 8 Kasım için günlük burndown ve gerçekleşmiş demo kaydı doğrulanamadı. Ek 20.

**Dondurma sonrası değişikliğe neden izin verdiniz?** Üyelik API’si vardı ama kullanıcı arayüzünde proje ekibini kuramıyorduk. Karar 16 yalnızca eksik üyelik akışını kapsadı. #179 üzerinden #185’e kadar izlenebiliyor. Ek 22.

**İşin tamamlandığını nasıl belirliyorsunuz?** Kartı PR’a bağlıyoruz. İnceleme, CI, gerekiyorsa test ve API belgesi, ürün sahibinin kabulü ve pano durumu ayrı kontroller. İdari kart kapanışı kabul kanıtı sağlamaz. Ek 21.

## Abdulkahhar Türkoğlu • Ürün

**Hedef kullanıcı kim?** Görevlerin, dosyaların ve gecikmelerin aynı proje altında izlenmesini isteyen küçük ve orta ölçekli yazılım ekipleri.

**UAT ile otomatik testin farkı ne?** Otomatik koşu beklenen davranışı tekrarlar. UAT kullanıcının senaryoyu tamamlayabildiğine dair ayrı bir kayıt sağlar. #185 sonrasında manuel D2 kontrolü hâlâ açık. Ek 24.

## Mustafa Şahin • API

**Arayüz kontrolü tek başına yeterli mi?** Her istek doğrudan API’ye de gelebilir. Sunucu JWT’yi doğrular, rolü ve ilgili proje erişimini denetler. Ek 17.

**Üyelik nasıl saklanıyor?** project_members kullanıcı ve proje kimliklerini eşler. Bir kullanıcı birden fazla projeye katılabilir. Ek 16.

**API ve arayüz aynı sözleşmeyi nasıl izliyor?** OpenAPI uç noktaları ve veri biçimlerini tanımlar. İstemci, progress yanıtından hem proje hem kişi sonuçlarını alır. Ek 17.

## Ümit Efe Özkaleli • Arayüz

**Görev değişikliği nasıl izleniyor?** Kanban durumunu değiştirdikten sonra görev ayrıntısında durum geçmişini açıyoruz. Kartın son durumu ve önceki geçişler ayrı görülebiliyor.

**Gantt üzerinde tarih değiştirilebilir mi?** Bu sürümde çizelge salt okunur. Tarih alanlarını görev formunda düzenleyip görünümü kontrol ediyoruz. Ek 23.

## Buğra Durmuş • Veri ve dağıtım

**Dosya güvenliğini nasıl sağlıyorsunuz?** Yükleme türü ve boyutu sunucuda denetlenir. Dosya içeriği diskte, proje ve yükleyen bilgisi veritabanında tutulur. İndirme sırasında erişim yeniden kontrol edilir.

**Çalışan ortam kaybolursa ne olur?** Yedek ve geri yükleme yönergesini staging üzerinde sınadık. Sunum sırasında kurulumu onarmaya çalışmadan yerel MP4’e geçiyoruz. Ek 25.

## Utku Uzun • Kalite

**422 testin hepsi uçtan uca mı?** 289 sunucu, 108 istemci ve 25 Chromium testi var. Yedi todo çalıştırılan testlerden ayrı. Ek 19.

**%98,1 neyi kapsıyor?** Sunucu satır kapsamını. Dal kapsamı %89,55. Kapsam ölçüsü tüm kullanım senaryolarının doğrulandığı anlamına gelmez.

**Nihai sürüm çıktı mı?** Kontrol ettiğimiz etiket v1.0-rc1. Nihai sürüm kararını #75 üzerinden takip ediyoruz.

## Mert Yanık • Raporlama

**Dört tamamlanmış görevle haftalık üç bitiş neden farklı?** Bir görev aralık başlamadan önce kapandı. Örnek veride tarihler 3, 8, 10 ve 13 Aralık. 8–14 Aralık filtresinde üçü kalıyor.

**Haftalık raporları nasıl kullandınız?** Bekleyen incelemeyi, sonraki adımı ve sorumlusunu GitHub kaydıyla ilişkilendirdik. Örneğin #185, 12 Aralık kesitinde açık, 14 Aralık ekinde birleşmiş olarak görünüyor.

[On iki ayrıntılı raporlama sorusu](mert-raporlama.md) · [API karşılaştırması](rapor-dogrulama.md)
