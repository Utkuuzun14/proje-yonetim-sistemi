'use strict';
const request = require('supertest');
const { createApp } = require('../../src/app');
const { pool } = require('../../src/db/pool');

afterAll(() => pool.end());

const login = (app, password, email = 'hakan@sektech.com') =>
  request(app).post('/api/auth/login').send({ email, password });

describe('Giriş deneme sınırı (SRS 4.2 · IP + e-posta başına 5 başarısız deneme / 15 dk)', () => {
  test('5 başarısız denemeden sonra 6. istek 429 + Retry-After döner', async () => {
    const app = createApp(); // kendi sayaç deposu
    for (let i = 0; i < 5; i += 1) {
      expect((await login(app, 'Yanlis123!')).status).toBe(401);
    }
    const blocked = await login(app, 'Yanlis123!');
    expect(blocked.status).toBe(429);
    expect(blocked.body.error.code).toBe('TOO_MANY_REQUESTS');
    expect(blocked.headers).toHaveProperty('retry-after');

    // Sınır aşıldıktan sonra doğru şifre de pencere bitene kadar engellenir
    expect((await login(app, 'Password123!')).status).toBe(429);
  });

  test('başarılı girişler sayaca eklenmez', async () => {
    const app = createApp();
    for (let i = 0; i < 8; i += 1) {
      expect((await login(app, 'Password123!')).status).toBe(200);
    }
    expect((await login(app, 'Yanlis123!')).status).toBe(401);
  });

  test('aynı ağdan farklı kullanıcıların eşzamanlı doğru girişlerinin hepsi 200 döner, kilit oluşmaz (#146)', async () => {
    const app = createApp();
    // Okul ağı senaryosu: aynı dış IP'den seed'deki 7 kullanıcı aynı anda, ikişer kez giriş yapar.
    // Sayaç yalnız 401'de artar; aynı hesaba eşzamanlı istek sınırı (#164) farklı kullanıcıları etkilemez.
    const users = ['hakan', 'utku', 'mustafa', 'bugra', 'umitefe', 'mert', 'abdulkahhar'].map((u) => `${u}@sektech.com`);
    const all = [...users, ...users].map((email) => login(app, 'Password123!', email));
    const statuses = (await Promise.all(all)).map((r) => r.status);
    expect(statuses).toEqual(Array(users.length * 2).fill(200));
    expect((await login(app, 'Password123!')).status).toBe(200);
  });

  test("aynı IP'yi paylaşan farklı hesaplar birbirini kilitlemez (#146)", async () => {
    const app = createApp();
    for (let i = 0; i < 5; i += 1) {
      expect((await login(app, 'Yanlis123!')).status).toBe(401);
    }
    expect((await login(app, 'Password123!')).status).toBe(429); // hakan kilitli
    // Aynı IP'den başka bir kullanıcı etkilenmez; e-posta büyük/küçük harf ve boşluktan bağımsız
    expect((await login(app, 'Password123!', 'mustafa@sektech.com')).status).toBe(200);
    expect((await login(app, 'Password123!', '  HAKAN@sektech.com ')).status).toBe(429);
  });

  test("aynı IP'den farklı e-postalara toplam hatalı deneme IP tavanında kesilir", async () => {
    const app = createApp({ loginRateLimit: { maxFailures: 5, maxFailuresPerIp: 3 } });
    expect((await login(app, 'Yanlis123!', 'utku@sektech.com')).status).toBe(401);
    expect((await login(app, 'Yanlis123!', 'mert@sektech.com')).status).toBe(401);
    expect((await login(app, 'Yanlis123!', 'yok@sektech.com')).status).toBe(401);
    const blocked = await login(app, 'Password123!', 'bugra@sektech.com');
    expect(blocked.status).toBe(429);
    expect(blocked.headers).toHaveProperty('retry-after');
  });

  test('doğrulama hataları (400) sayaca eklenmez', async () => {
    const app = createApp({ loginRateLimit: { maxFailures: 1 } });
    for (let i = 0; i < 3; i += 1) {
      expect((await request(app).post('/api/auth/login').send({ email: 'gecersiz' })).status).toBe(400);
    }
    expect((await login(app, 'Password123!')).status).toBe(200);
  });

  // R-AUTH-09 (#164): sınır, sayaç artmadan önce kontrol edilirse aynı anda gelen yanlış parolaların hepsi
  // değerlendirilir ve kaba kuvvet koruması delinir. Devam eden istekler de sayılmalı.
  test('tek hesaba eşzamanlı yanlış parolalar sınırı aşamaz: en fazla 5 değerlendirilir (#164)', async () => {
    const app = createApp();
    const statuses = (await Promise.all(Array.from({ length: 20 }, () => login(app, 'Yanlis123!')))).map((r) => r.status);
    expect(statuses.filter((s) => s === 401).length).toBeLessThanOrEqual(5);
    expect(statuses.filter((s) => s === 429).length).toBeGreaterThanOrEqual(15);
    expect((await login(app, 'Password123!')).status).toBe(429); // hesap kilitli
  });

  // R-AUTH-09 (#164): parola püskürtme — farklı hesaplara eşzamanlı deneme IP tavanını aşamaz
  test('farklı hesaplara eşzamanlı yanlış parolalar IP tavanını aşamaz (#164)', async () => {
    const app = createApp({ loginRateLimit: { maxFailuresPerIp: 5 } });
    const res = await Promise.all(Array.from({ length: 20 }, (_, i) => login(app, 'Yanlis123!', `puskurtme${i}@sektech.com`)));
    expect(res.filter((r) => r.status === 401).length).toBeLessThanOrEqual(5);
    const limited = res.filter((r) => r.status === 429);
    expect(limited.length).toBeGreaterThanOrEqual(15);
    expect(limited.every((r) => Number(r.headers['retry-after']) >= 1)).toBe(true);
  });

  // R-AUTH-10 (#165): okul ağı — aynı dış IP'den bir sınıf birkaç kez yanlış yazınca, hiç hata yapmamış
  // kullanıcı varsayılan ayarlarla kilitlenmemeli.
  test("paylaşılan IP'de 30 kişi × 2 hata, hata yapmamış kullanıcıyı kilitlemez (#165)", async () => {
    const app = createApp();
    for (let round = 0; round < 2; round += 1) {
      const r = await Promise.all(Array.from({ length: 30 }, (_, i) => login(app, 'Yanlis123!', `ogrenci${i}@sektech.com`)));
      expect(r.every((x) => x.status === 401)).toBe(true);
    }
    expect((await login(app, 'Password123!', 'utku@sektech.com')).status).toBe(200);
  });

  test('pencere süresi dolunca tekrar denenebilir', async () => {
    // Pencere, iki bcrypt karşılaştırmasının yavaş makinede bile sığacağı kadar geniş tutulur;
    // 300 ms'lik pencere CI/yerelde ara sıra 429 yerine 401 döndürüyordu.
    const windowMs = 2000;
    const app = createApp({ loginRateLimit: { windowMs, maxFailures: 2 } });
    await login(app, 'Yanlis123!');
    await login(app, 'Yanlis123!');
    expect((await login(app, 'Yanlis123!')).status).toBe(429);
    await new Promise((r) => setTimeout(r, windowMs + 200));
    expect((await login(app, 'Password123!')).status).toBe(200);
  });

  test('kayıt uç noktası giriş sınırından etkilenmez', async () => {
    const app = createApp({ loginRateLimit: { maxFailures: 1 } });
    await login(app, 'Yanlis123!');
    expect((await login(app, 'Yanlis123!')).status).toBe(429);
    const res = await request(app).post('/api/auth/register').send({ name: 'Kayıt', email: `rl.${Date.now()}@sektech.com`, password: 'Gizli123!' });
    expect(res.status).toBe(201);
  });
});
