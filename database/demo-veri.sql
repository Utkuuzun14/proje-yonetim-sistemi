-- =============================================================================
-- Demo verisi · "Etkinlik Sitesi" projesi (#152, #62 sabit kabul veri seti)
-- Sorumlu: Buğra Durmuş (Veri Tabanı / DevOps). Buğra'nın yerine geçici olarak Mustafa Şahin hazırladı.
--
-- Rapor ekranlarının sunumda docs/urun/62-rapor-kabul-ve-sunum-kurgusu.md §2'deki sayıları
-- göstermesi için tek bir demo projesi kurar:
--   10 görev → 4 Done / 3 In Progress / 3 To Do → ilerleme %40, geciken 3
--   Utku  (Üye 1): 5 görev → 2 Done, 2 In Progress, 1 To Do → 2 geciken (%40)
--   Buğra (Üye 2): 5 görev → 2 Done, 1 In Progress, 2 To Do → 1 geciken (%40)
--   Done olan iki görevin bitiş tarihi geçmiştir; geciken sayılmazlar (R-04 kuralı).
--   Ümit Efe projeye üye değildir (R-07 / Adım 1 yetki izolasyonu kontrolü).
--   Hakan proje sahibidir; Yönetici olduğu için üyelik olmadan da tüm projeleri görür.
--
-- Tarihler CURRENT_DATE'e göre yazılır: betik hangi gün çalışırsa çalışsın geciken sayısı 3 olur
-- ve son 7 günlük tarih aralığında 3 görev tamamlanmış görünür (task_status_history).
--
-- Güvenlik ve tekrar çalıştırma:
--   - Yalnız adı 'Etkinlik Sitesi' olan projeyi siler ve yeniden kurar (görevler, geçmiş, yorumlar,
--     üyelikler ve dosya kayıtları CASCADE ile gider). Diğer projelere ve kullanıcılara dokunmaz.
--   - Prova sonrası sayıları sıfırlamak için betiği yeniden çalıştırmak yeterlidir.
--   - Silinen projeye yüklenmiş dosyaların diskteki kopyası (UPLOAD_DIR) silinmez.
--   - seed.sql kullanıcıları (hakan, utku, bugra) yoksa hata verip hiçbir şey değiştirmez.
--
-- Kullanım (init.sql + seed.sql yüklü bir VT'de):
--   docker exec -i sektech-db psql -U admin -d sektech -v ON_ERROR_STOP=1 < database/demo-veri.sql
--   psql "postgresql://admin:password@localhost:5433/sektech" -v ON_ERROR_STOP=1 -f database/demo-veri.sql
-- =============================================================================

BEGIN;

DO $$
DECLARE
    v_hakan INT;
    v_utku  INT;
    v_bugra INT;
    v_proje INT;
    v_gorev INT;
    v_bugun DATE := CURRENT_DATE;
    r RECORD;
BEGIN
    SELECT id INTO v_hakan FROM users WHERE email = 'hakan@sektech.com';
    SELECT id INTO v_utku  FROM users WHERE email = 'utku@sektech.com';
    SELECT id INTO v_bugra FROM users WHERE email = 'bugra@sektech.com';
    IF v_hakan IS NULL OR v_utku IS NULL OR v_bugra IS NULL THEN
        RAISE EXCEPTION 'Demo kullanıcıları bulunamadı (hakan/utku/bugra@sektech.com). Önce seed.sql yükleyin.';
    END IF;

    -- Önceki demo projesini temizle (yalnız bu ad)
    DELETE FROM projects WHERE name = 'Etkinlik Sitesi';

    INSERT INTO projects (owner_id, name, description, start_date, end_date, created_at)
    VALUES (v_hakan, 'Etkinlik Sitesi',
            'Konferans ve atölye etkinlikleri için bilet satış ve tanıtım sitesi (demo projesi).',
            v_bugun - 21, v_bugun + 14, v_bugun - 21)
    RETURNING id INTO v_proje;

    INSERT INTO project_members (project_id, user_id, joined_at) VALUES
        (v_proje, v_utku,  v_bugun - 21),
        (v_proje, v_bugra, v_bugun - 21);

    -- bas/bit: bugüne göre gün farkı; acilis: oluşturulma (gün önce);
    -- ilerleme/bitis: In Progress ve Done geçişlerinin gün önce değeri (yoksa NULL)
    FOR r IN
        SELECT * FROM (VALUES
            -- Utku: 2 Done, 2 In Progress (ikisi gecikmiş), 1 To Do
            ('Etkinlik ana sayfası tasarımı',  'Ana sayfa düzeni, öne çıkan etkinlikler ve arama kutusu.',
             'Done',        'High',     'Feature', 'utku',  -20, -10, 20, 15, 6),
            ('Etkinlik listesi API''si',       'Tarih ve kategoriye göre filtrelenen etkinlik listesi uç noktası.',
             'Done',        'High',     'Feature', 'utku',  -14, -5,  14, 10, 4),
            ('Bilet satın alma akışı',         'Sepet, katılımcı bilgisi ve sipariş özeti adımları.',
             'In Progress', 'Critical', 'Feature', 'utku',  -10, -3,  12, 8,  NULL),
            ('Ödeme sağlayıcı entegrasyonu',   'Test ortamında kartla ödeme ve iade senaryoları.',
             'In Progress', 'High',     'Task',    'utku',  -7,  -1,  9,  5,  NULL),
            ('Kayıt e-postası şablonu',        'Bilet alımından sonra gönderilen onay e-postası.',
             'To Do',       'Low',      'Task',    'utku',  2,   7,   6,  NULL, NULL),
            -- Buğra: 2 Done, 1 In Progress, 2 To Do (biri gecikmiş)
            ('Etkinlik veri tabanı şeması',    'Etkinlik, oturum, bilet ve katılımcı tabloları.',
             'Done',        'High',     'Task',    'bugra', -21, -12, 21, 18, 11),
            ('Konuşmacı profilleri sayfası',   'Konuşmacı fotoğrafı, biyografisi ve oturumları.',
             'Done',        'Medium',   'Feature', 'bugra', -9,  -2,  13, 6,  1),
            ('Mobil uyum düzeltmeleri',        'Etkinlik ayrıntısı ve bilet ekranında 390 px taşmaları.',
             'In Progress', 'Medium',   'Bug',     'bugra', -2,  3,   5,  2,  NULL),
            ('Bilet QR kodu üretimi',          'Her bilet için girişte okutulacak tekil QR kodu.',
             'To Do',       'High',     'Feature', 'bugra', -6,  -2,  11, NULL, NULL),
            ('Sponsor logoları bölümü',        'Ana sayfa altına sponsor logoları ve bağlantıları.',
             'To Do',       'Low',      'Task',    'bugra', 4,   10,  3,  NULL, NULL)
        ) AS g(baslik, aciklama, durum, oncelik, tur, kisi, bas, bit, acilis, ilerleme, bitis)
    LOOP
        INSERT INTO tasks (project_id, title, description, status, priority, type, assignee_id,
                           start_date, end_date, created_at, updated_at)
        VALUES (v_proje, r.baslik, r.aciklama, r.durum, r.oncelik, r.tur,
                CASE r.kisi WHEN 'utku' THEN v_utku ELSE v_bugra END,
                v_bugun + r.bas, v_bugun + r.bit,
                v_bugun - r.acilis + TIME '10:00',
                v_bugun - COALESCE(r.bitis, r.ilerleme, r.acilis) + TIME '10:00')
        RETURNING id INTO v_gorev;

        -- Durum geçmişi API ile aynı biçimde: oluşturma (NULL → To Do), sonra her geçiş
        INSERT INTO task_status_history (task_id, old_status, new_status, changed_by_id, changed_at)
        VALUES (v_gorev, NULL, 'To Do', v_hakan, v_bugun - r.acilis + TIME '10:00');
        IF r.ilerleme IS NOT NULL THEN
            INSERT INTO task_status_history (task_id, old_status, new_status, changed_by_id, changed_at)
            VALUES (v_gorev, 'To Do', 'In Progress',
                    CASE r.kisi WHEN 'utku' THEN v_utku ELSE v_bugra END, v_bugun - r.ilerleme + TIME '11:00');
        END IF;
        IF r.bitis IS NOT NULL THEN
            INSERT INTO task_status_history (task_id, old_status, new_status, changed_by_id, changed_at)
            VALUES (v_gorev, 'In Progress', 'Done',
                    CASE r.kisi WHEN 'utku' THEN v_utku ELSE v_bugra END, v_bugun - r.bitis + TIME '16:00');
        END IF;
    END LOOP;

    -- Görev ayrıntısında boş görünmemesi için birkaç yorum
    INSERT INTO comments (task_id, author_id, content, created_at)
    SELECT t.id, c.yazar, c.metin, v_bugun - c.gun + TIME '14:00'
      FROM (VALUES
              ('Bilet satın alma akışı',       v_hakan, 'Sipariş özeti adımı jüri demosunda gösterilecek, öncelik bunda.', 4),
              ('Bilet satın alma akışı',       v_utku,  'Sepet adımı bitti, katılımcı formu kaldı.', 2),
              ('Bilet QR kodu üretimi',        v_hakan, 'Bitiş tarihi geçti; Buğra, mobil düzeltmelerden sonra buna geçebilir misin?', 1),
              ('Konuşmacı profilleri sayfası', v_bugra, 'Fotoğraflar 400 px''e küçültüldü, sayfa hızlandı.', 1)
           ) AS c(baslik, yazar, metin, gun)
      JOIN tasks t ON t.project_id = v_proje AND t.title = c.baslik;

    RAISE NOTICE 'Demo projesi hazır: "Etkinlik Sitesi" (id %). 10 görev, 4 Done, %%40, geciken 3.', v_proje;
END $$;

COMMIT;
