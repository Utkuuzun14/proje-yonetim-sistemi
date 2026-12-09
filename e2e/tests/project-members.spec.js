const { test, expect } = require('@playwright/test');
const { login, apiLogin, SEED, suffix } = require('./helpers');

test('Yönetici yeni projeye üye ekler ve çıkarır; ekip üyesinin proje erişimi değişir (#179)', async ({ page, browser, request, baseURL }) => {
  const admin = await apiLogin(request, SEED.admin.email);
  const member = await apiLogin(request, SEED.member.email);
  const projectName = 'E2E Üyelik ' + suffix();
  const memberContext = await browser.newContext({ baseURL });
  let projectId;
  try {
    await login(page, SEED.admin.email);
    await page.getByRole('button', {name:'Yeni proje'}).click();
    await page.getByLabel('Proje adı').fill(projectName);
    await page.getByLabel('Başlangıç tarihi').fill('2026-12-09');
    await page.getByLabel('Bitiş tarihi').fill('2026-12-21');
    const createdPromise = page.waitForResponse(r => r.url().endsWith('/api/projects') && r.request().method() === 'POST');
    await page.getByRole('button', {name:'Projeyi kaydet'}).click();
    const created = await createdPromise;
    expect(created.status()).toBe(201);
    projectId = (await created.json()).data.id;
    const projectUrl = '/uygulama/projeler/' + projectId;

    const memberPage = await memberContext.newPage();
    await login(memberPage, SEED.member.email);
    await expect(memberPage.getByRole('link', {name:projectName,exact:true})).toHaveCount(0);

    await page.getByRole('link', {name:projectName,exact:true}).click();
    await page.getByRole('button', {name:'Üye ekle'}).click();
    const select = page.getByRole('combobox', {name:'Kullanıcı'});
    await expect(select.getByRole('option', {name:new RegExp(SEED.member.name)})).toBeAttached();
    await select.selectOption(String(member.user.id));
    await page.getByRole('button', {name:'Üyeyi ekle'}).click();
    await expect(page.getByRole('status').filter({hasText:'Üye eklendi.'})).toBeVisible();
    await expect(page.getByText(SEED.member.name, {exact:true})).toBeVisible();

    await memberPage.reload();
    await memberPage.getByRole('link', {name:projectName,exact:true}).click();
    await expect(memberPage.getByRole('heading', {name:'Proje üyeleri'})).toBeVisible();
    await expect(memberPage.getByRole('button', {name:'Üye ekle'})).toHaveCount(0);
    await expect(memberPage.getByRole('button', {name:/üyeyi çıkar/})).toHaveCount(0);

    await page.getByRole('button', {name:SEED.member.name + ' adlı üyeyi çıkar'}).click();
    await page.getByRole('dialog').getByRole('button', {name:'Üyeyi çıkar'}).click();
    await expect(page.getByRole('status').filter({hasText:'Üye projeden çıkarıldı.'})).toBeVisible();
    await expect(page.getByText(SEED.member.name, {exact:true})).toHaveCount(0);
    await memberPage.goto(projectUrl);
    await expect(memberPage.getByRole('alert')).toContainText('erişim iznin yok');
  } finally {
    await memberContext.close();
    if (projectId) await request.delete('/api/projects/' + projectId, {headers:admin.headers});
  }
});
