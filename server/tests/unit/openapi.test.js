'use strict';
/**
 * Kart #72 — API dokümanı v1 (openapi.yaml) ile çalışan uygulamanın uyumu.
 * Express'e kayıtlı her uç nokta dokümanda, dokümandaki her uç nokta uygulamada olmalı.
 * Yeni bir rota eklenip dokümana yazılmazsa (veya tersi) bu test kırmızı olur.
 */
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');
const { createApp } = require('../../src/app');

const spec = YAML.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'docs', 'openapi.yaml'), 'utf8'));
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const DOC_ROUTES = new Set(['/api/openapi.json']); // dokümanın kendisi

/** Express 4 bağlama (mount) katmanının regexp'inden yolu geri kurar: ^/api/projects(?:/([^/]+?))/tasks → /api/projects/{id}/tasks */
function mountPath(layer) {
  let i = 0;
  return layer.regexp.source
    .replace(/^\^/, '')
    .replace(/\\\/\?\(\?=\\\/\|\$\)$/i, '')
    .replace(/\\\//g, '/')
    .replace(/\(\?:\/\(\[\^\/\]\+\?\)\)/g, () => `/{${layer.keys[i++].name}}`);
}

const toOpenApi = (p) => p.replace(/:(\w+)/g, '{$1}').replace(/\/$/, '');

function appRoutes() {
  const routes = new Set();
  for (const layer of createApp()._router.stack) {
    if (layer.route) {
      for (const m of Object.keys(layer.route.methods)) routes.add(`${m} ${toOpenApi(layer.route.path)}`);
    } else if (layer.name === 'router') {
      const base = mountPath(layer);
      for (const sub of layer.handle.stack) {
        if (!sub.route) continue;
        for (const m of Object.keys(sub.route.methods)) routes.add(`${m} ${toOpenApi(base + sub.route.path)}`);
      }
    }
  }
  return [...routes].filter((r) => !DOC_ROUTES.has(r.split(' ')[1])).sort();
}

function specOperations() {
  const ops = [];
  for (const [p, item] of Object.entries(spec.paths)) {
    for (const m of METHODS) if (item[m]) ops.push({ key: `${m} ${p}`, path: p, op: item[m], params: [...(item.parameters || []), ...(item[m].parameters || [])] });
  }
  return ops;
}

describe('openapi.yaml — API dokümanı v1', () => {
  test('sürüm 1.0.0 ve taslak (x-durum) uç nokta kalmadı', () => {
    expect(spec.info.version).toBe('1.0.0');
    for (const { key, op } of specOperations()) expect([key, op['x-durum']]).toEqual([key, undefined]);
  });

  test('uygulamadaki uç noktalar ile dokümandakiler birebir aynı', () => {
    const documented = specOperations().map((o) => o.key).sort();
    expect(appRoutes()).toEqual(documented);
  });

  test('her işlemin etiketi ve özeti var', () => {
    const tags = new Set(spec.tags.map((t) => t.name));
    for (const { key, op } of specOperations()) {
      expect([key, op.summary && op.summary.length > 0]).toEqual([key, true]);
      expect([key, op.tags.every((t) => tags.has(t))]).toEqual([key, true]);
    }
  });

  test('oturum isteyen her işlem 401, yol parametresi alan her işlem 400 belgeliyor', () => {
    for (const { key, op, path: p } of specOperations()) {
      const codes = Object.keys(op.responses);
      if (op.security) expect([key, codes.includes('401')]).toEqual([key, true]);
      if (p.includes('{')) expect([key, codes.includes('400')]).toEqual([key, true]);
      if (/\{id\}/.test(p) && op.security) expect([key, codes.includes('404') || codes.includes('403')]).toEqual([key, true]);
    }
  });

  test('tüm $ref başvuruları çözülüyor', () => {
    const refs = JSON.stringify(spec).match(/"\$ref":"[^"]+"/g) || [];
    for (const ref of new Set(refs)) {
      const target = ref.slice(8, -1).replace(/^#\//, '').split('/');
      const resolved = target.reduce((node, key) => (node ? node[key] : undefined), spec);
      expect([ref, resolved !== undefined]).toEqual([ref, true]);
    }
  });

  test('dokümandaki hata kodları errorHandler ve AppError ile tutarlı', () => {
    const src = ['middleware/errorHandler.js', 'utils/AppError.js', 'middleware/loginRateLimit.js', 'modules/health/health.routes.js']
      .map((f) => fs.readFileSync(path.join(__dirname, '..', '..', 'src', f), 'utf8'))
      .join('\n');
    const used = new Set(src.match(/'[A-Z][A-Z_]{4,}'/g).map((s) => s.slice(1, -1)));
    const documented = spec.components.schemas.Error.properties.error.properties.code.enum;
    for (const code of used) expect([code, documented.includes(code)]).toEqual([code, true]);
  });
});
