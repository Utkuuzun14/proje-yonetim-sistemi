// US-08 · R-01…R-05 — Rapor ekranları (#151) gerçek rapor API'sine (#150) karşı (#74).
// Hesabı elle bilinen küçük bir veri seti, her test için ayrı ve geçici bir projeye API ile kurulur.
// Böylece seed verisi veya diğer testlerin görevleri sonucu değiştirmez; proje testin sonunda silinir.
//
// Veri seti (Ekip Üyesi = Utku, proje üyesi):
//   T1  Utku         Done          → tamamlanan
//   T2  Utku         In Progress   bitiş geçmişte → geciken
//   T3  atanmamış    To Do
//   T4  Utku         To Do         bitiş gelecekte
// Beklenen: toplam 4 · 1 / 1 / 2 · %25 · geciken 1 · atanmamış 1 · Utku 3 atanan / 1 biten (%33,3)
const { test, expect } = require('@playwright/test');
const { SEED, login, apiLogin, suffix } = require('./helpers');

const PAST = '2026-01-15';
const FUTURE = '2031-01-15';
const SEED_NON_MEMBER_PROJECT = 2; // Seed: Utku bu projenin üyesi değil

const card = (page, heading) =>
  page.locator('section.card').filter({ has: page.getByRole('heading', { name: heading, exact: true }) });
const value = (scope, label) =>
  scope.locator('.report-summary > div').filter({ has: scope.page().getByText(label, { exact: true }) }).locator('dd');

async function setStatus(request, auth, id, status) {
  const res = await request.patch(`/api/tasks/${id}`, { headers: auth.headers, data: { status } });
  expect(res.status()).toBe(200);
}

test.describe('Raporlar (Sprint 6)', () => {
  let admin;
  let member;
  let project;
  let tasks;

  test.beforeEach(async ({ request }) => {
    admin = await apiLogin(request, SEED.admin.email);
    member = await apiLogin(request, SEED.member.email);

    const p = await request.post('/api/projects', {
      headers: admin.headers,
      data: { name: `E2E Rapor ${suffix()}`, start_date: '2026-01-01', end_date: '2031-12-31' },
    });
    expect(p.status()).toBe(201);
    project = (await p.json()).data;
    const m = await request.post(`/api/projects/${project.id}/members`, { headers: admin.headers, data: { userId: member.user.id } });
    expect(m.status()).toBe(201);

    const make = async (title, data) => {
      const res = await request.post(`/api/projects/${project.id}/tasks`, { headers: admin.headers, data: { title, ...data } });
      expect(res.status()).toBe(201);
      return (await res.json()).data;
    };
    tasks = {
      t1: await make('Rapor T1', { assignee_id: member.user.id, end_date: FUTURE }),
      t2: await make('Rapor T2', { assignee_id: member.user.id, end_date: PAST }),
      t3: await make('Rapor T3', {}),
      t4: await make('Rapor T4', { assignee_id: member.user.id, end_date: FUTURE }),
    };
    // Durumlar PATCH ile değişir ki tamamlanma geçmişe (task_status_history) yazılsın
    await setStatus(request, admin, tasks.t1.id, 'Done');
    await setStatus(request, admin, tasks.t2.id, 'In Progress');
  });

  test.afterEach(async ({ request }) => {
    if (project) await request.delete(`/api/projects/${project.id}`, { headers: admin.headers });
  });

  test('R-01/R-03: Ekip Üyesi menüden raporu açar; ilerleme, durum sayıları ve kişi satırı veriyle tutarlı', async ({ page }) => {
    await login(page, SEED.member.email);
    await page.getByRole('navigation', { name: 'Hesap menüsü' }).getByRole('link', { name: 'Raporlar' }).click();
    await expect(page.getByRole('heading', { name: 'Raporlar', level: 1 })).toBeVisible();
    await page.getByRole('link', { name: project.name }).click();
    await expect(page.getByRole('heading', { name: `${project.name} · Raporlar` })).toBeVisible();

    const progress = card(page, 'Proje ilerlemesi');
    await expect(progress).toContainText('%25');
    await expect(progress.getByRole('progressbar', { name: 'Proje tamamlanma oranı' })).toHaveAttribute('value', '25');
    await expect(value(progress, 'Toplam görev')).toHaveText('4');
    await expect(value(progress, 'Yapılacak (To Do)')).toHaveText('2');
    await expect(value(progress, 'Devam eden (In Progress)')).toHaveText('1');
    await expect(value(progress, 'Tamamlanan (Done)')).toHaveText('1');
    await expect(value(progress, 'Geciken')).toHaveText('1');
    await expect(value(progress, 'Atanmamış')).toHaveText('1');

    // Kişi, Atanan, Yapılacak, Devam eden, Tamamlanan, Geciken, Tamamlama
    const row = page.getByRole('row', { name: new RegExp(`^${SEED.member.name}`) });
    await expect(row.getByRole('cell')).toHaveText(['3', '1', '1', '1', '1', '%33,3']);
  });

  test('R-05: tarih aralığı iki ucu dahil; boş aralık ve ters aralık açıklayıcı mesaj verir', async ({ page }) => {
    await login(page, SEED.member.email);
    await page.goto(`/uygulama/projeler/${project.id}/raporlar`);
    const range = card(page, 'Tarih aralıklı ilerleme');

    // Ters aralık: istek gitmeden uyarı
    let rangeRequests = 0;
    page.on('request', (r) => { if (r.url().includes('/reports/range')) rangeRequests += 1; });
    await range.getByLabel('Başlangıç tarihi').fill('2030-12-31');
    await range.getByLabel('Bitiş tarihi').fill('2030-01-01');
    await range.getByRole('button', { name: 'Raporu getir' }).click();
    await expect(range.getByRole('alert')).toContainText('bitiş başlangıçtan önce olamaz');
    expect(rangeRequests).toBe(0);

    // Görevin olmadığı aralık
    await range.getByLabel('Başlangıç tarihi').fill('2030-01-01');
    await range.getByLabel('Bitiş tarihi').fill('2030-01-31');
    await range.getByRole('button', { name: 'Raporu getir' }).click();
    const result = page.getByRole('region', { name: 'Tarih aralığı sonucu' });
    await expect(result).toContainText('2030-01-01 – 2030-01-31');
    await expect(value(result, 'Oluşturulan görev')).toHaveText('0');
    await expect(value(result, 'Tamamlanan görev')).toHaveText('0');
    await expect(result).toContainText('Bu aralıkta oluşturulan veya tamamlanan görev yok.');

    // Projenin tüm süresi: 4 oluşturulan, 1 tamamlanan (geçmişten)
    await range.getByLabel('Başlangıç tarihi').fill('2026-01-01');
    await range.getByLabel('Bitiş tarihi').fill('2031-12-31');
    await range.getByRole('button', { name: 'Raporu getir' }).click();
    await expect(result).toContainText('2026-01-01 – 2031-12-31');
    await expect(value(result, 'Oluşturulan görev')).toHaveText('4');
    await expect(value(result, 'Tamamlanan görev')).toHaveText('1');
  });

  test('R-04: görev Done olunca "Raporları yenile" ile oran ve kişi satırı güncellenir', async ({ page, request }) => {
    await login(page, SEED.member.email);
    await page.goto(`/uygulama/projeler/${project.id}/raporlar`);
    const progress = card(page, 'Proje ilerlemesi');
    await expect(progress).toContainText('%25');

    await setStatus(request, member, tasks.t4.id, 'Done');
    await page.getByRole('button', { name: 'Raporları yenile' }).click();

    await expect(progress).toContainText('%50');
    await expect(value(progress, 'Tamamlanan (Done)')).toHaveText('2');
    const row = page.getByRole('row', { name: new RegExp(`^${SEED.member.name}`) });
    await expect(row.getByRole('cell').last()).toHaveText('%66,7');
  });

  test('yetki: Ekip Üyesi üyesi olmadığı projenin raporunu göremez, veri sızmaz', async ({ page }) => {
    await login(page, SEED.member.email);
    await page.goto(`/uygulama/projeler/${SEED_NON_MEMBER_PROJECT}/raporlar`);
    await expect(page.getByRole('alert')).toContainText('Proje bulunamadı veya raporlarına erişim iznin yok.');
    await expect(page.getByText('Proje ilerlemesi')).toHaveCount(0);
    await expect(page.getByRole('table')).toHaveCount(0);
  });
});
