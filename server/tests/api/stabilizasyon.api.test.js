'use strict';
/**
 * Kart #72 — Backend stabilizasyonu ve güvenlik kontrolleri (Sprint 7).
 *
 * Her test, 30 Kasım develop'ta 500 (INTERNAL_ERROR) dönen bir girdiyi sınar. Beklenen: istemci hatası
 * ayrıntı sızdırmadan 4xx olarak döner ve VT'de kayıt oluşmaz.
 */
const request = require('supertest');
const jwt = require('jsonwebtoken');
const { createApp } = require('../../src/app');
const errorHandler = require('../../src/middleware/errorHandler');
const { pool } = require('../../src/db/pool');

const app = createApp();
const PROJECT_ID = 1; // seed: SEK TECH Proje Yönetim Platformu
let token;

const auth = (req) => req.set('Authorization', `Bearer ${token}`);
const signed = (payload, options) => jwt.sign(payload, process.env.JWT_SECRET, options);

beforeAll(async () => {
  const res = await request(app).post('/api/auth/login').send({ email: 'hakan@sektech.com', password: 'Password123!' });
  token = res.body.data.token;
});

afterAll(() => pool.end());

describe('Girdi doğrulama: 0000 yılı (PostgreSQL DATE aralığı dışında)', () => {
  test('proje oluşturma → 400, kayıt yok', async () => {
    const name = `Yıl sıfır ${Date.now()}`;
    const res = await auth(request(app).post('/api/projects')).send({ name, start_date: '0000-01-01' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details).toEqual([expect.objectContaining({ field: 'start_date' })]);
    const { rowCount } = await pool.query('SELECT 1 FROM projects WHERE name = $1', [name]);
    expect(rowCount).toBe(0);
  });

  test('proje güncelleme → 400', async () => {
    const res = await auth(request(app).patch(`/api/projects/${PROJECT_ID}`)).send({ end_date: '0000-12-31' });
    expect(res.status).toBe(400);
    expect(res.body.error.details).toEqual([expect.objectContaining({ field: 'end_date' })]);
  });

  test('görev oluşturma ve güncelleme → 400', async () => {
    const create = await auth(request(app).post(`/api/projects/${PROJECT_ID}/tasks`)).send({ title: 't', end_date: '0000-03-01' });
    expect(create.status).toBe(400);
    expect(create.body.error.details).toEqual([expect.objectContaining({ field: 'end_date' })]);

    const { rows } = await pool.query('SELECT id FROM tasks WHERE project_id = $1 ORDER BY id LIMIT 1', [PROJECT_ID]);
    const update = await auth(request(app).patch(`/api/tasks/${rows[0].id}`)).send({ start_date: '0000-01-01' });
    expect(update.status).toBe(400);
  });

  test('görev listesi from/to filtresi → 400', async () => {
    const res = await auth(request(app).get(`/api/projects/${PROJECT_ID}/tasks?from=0000-01-01`));
    expect(res.status).toBe(400);
    expect(res.body.error.details).toEqual([expect.objectContaining({ field: 'from' })]);
  });

  test('tarih aralıklı rapor → 400', async () => {
    const res = await auth(request(app).get(`/api/projects/${PROJECT_ID}/reports/range?from=0000-01-01&to=2026-01-01`));
    expect(res.status).toBe(400);
    expect(res.body.error.details).toEqual([expect.objectContaining({ field: 'from' })]);
  });

  test('0001 ve 9999 yılları geçerli kalır', async () => {
    const res = await auth(request(app).get(`/api/projects/${PROJECT_ID}/reports/range?from=0001-01-01&to=9999-12-31`));
    expect(res.status).toBe(200);
  });
});

describe('Bozuk URL kodlaması', () => {
  test.each([
    ['/api/projects/%E0%A4%A'],
    ['/api/projects/%E0%A4%A/tasks'],
    ['/api/tasks/%ZZ/comments'],
  ])('%s → 400 BAD_REQUEST (500 değil)', async (url) => {
    const res = await auth(request(app).get(url));
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: { code: 'BAD_REQUEST', message: expect.any(String) } });
  });
});

describe('Token doğrulama', () => {
  test('sub sayı değilse → 401 (500 değil)', async () => {
    for (const sub of ['abc', '0', '-1', '99999999999', '1.5']) {
      const res = await request(app).get('/api/projects').set('Authorization', `Bearer ${signed({ sub })}`);
      expect(res.status).toBe(401);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    }
  });

  test('alg: none token → 401', async () => {
    const none = `${Buffer.from('{"alg":"none","typ":"JWT"}').toString('base64url')}.${Buffer.from('{"sub":"1"}').toString('base64url')}.`;
    const res = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${none}`);
    expect(res.status).toBe(401);
  });

  test('aynı gizli anahtarla HS256 dışı algoritma (HS512) → 401', async () => {
    const res = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${signed({ sub: '1' }, { algorithm: 'HS512' })}`);
    expect(res.status).toBe(401);
  });

  test('geçerli HS256 token çalışmaya devam eder', async () => {
    const res = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe('hakan@sektech.com');
  });
});

describe('errorHandler: VT ve çerçeve hataları', () => {
  const run = (err) => {
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn().mockReturnThis() };
    errorHandler(err, {}, res, () => {});
    return { status: res.status.mock.calls[0][0], body: res.json.mock.calls[0][0] };
  };
  const pgError = (code) => Object.assign(new Error('pg'), { code, severity: 'ERROR' });

  test('PostgreSQL 22xxx (veri hatası) → 400 VALIDATION_ERROR, ayrıntı sızmaz', () => {
    const { status, body } = run(pgError('22008'));
    expect(status).toBe(400);
    expect(body).toEqual({ error: { code: 'VALIDATION_ERROR', message: 'Gönderilen veriler geçersiz.' } });
  });

  test('PostgreSQL 23503 (ilişkili kayıt arada silindi) → 409 CONFLICT', () => {
    const { status, body } = run(pgError('23503'));
    expect(status).toBe(409);
    expect(body.error.code).toBe('CONFLICT');
  });

  test('desteklenmeyen charset (body-parser 415) → 415', () => {
    const { status, body } = run(Object.assign(new Error('unsupported charset'), { status: 415, type: 'charset.unsupported' }));
    expect(status).toBe(415);
    expect(body.error.code).toBe('UNSUPPORTED_MEDIA_TYPE');
  });

  test('diğer VT hataları ve durum kodsuz hatalar → 500, ayrıntı sızmaz', () => {
    for (const err of [pgError('42P01'), new Error('beklenmeyen'), Object.assign(new Error('x'), { status: 503 })]) {
      const { status, body } = run(err);
      expect(status).toBe(500);
      expect(body).toEqual({ error: { code: 'INTERNAL_ERROR', message: 'Beklenmeyen bir sunucu hatası oluştu.' } });
    }
  });
});
