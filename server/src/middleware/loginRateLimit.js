'use strict';
const config = require('../config');

/**
 * SRS 4.2 (5): /api/auth/login için pencere başına en fazla N **başarısız** deneme (#146 tam çözüm).
 *
 * - Sayaç yalnız 401 (yanlış e-posta/parola) yanıtında artar. Başarılı girişler, 400 doğrulama
 *   hataları ve 429'lar hiç sayılmaz. Bu yüzden eşzamanlı doğru girişler birbirini kilitlemez.
 * - Anahtar IP + e-posta: aynı dış IP'yi paylaşan kullanıcılar (okul ağı, nginx arkası) birbirinin
 *   hatalı denemesiyle kilitlenmez. Bir hesap için aynı IP'den `maxFailures` hatadan sonra 429.
 * - IP tavanı: tek IP'den farklı e-postalara parola denemeye (credential spraying) karşı aynı IP'nin
 *   tüm hatalı denemeleri `maxFailuresPerIp`'te kesilir.
 * - Sınır aşılınca doğru parola da pencere bitene kadar 429 alır (kaba kuvvet koruması).
 *   Yanıtta `Retry-After` (saniye) başlığı döner.
 *
 * Sınır, sayaç artmadan önce kontrol edildiği için aynı anda gönderilen yanlış parolalar
 * ilk yanıtlar dönene kadar geçebilir. Bcrypt maliyeti bu açığı küçük tutar.
 * Her createApp() çağrısı kendi bellek içi deposunu oluşturur (testlerde birbirini etkilemez).
 */
function createLoginRateLimit(options = {}) {
  const windowMs = options.windowMs ?? config.loginRateLimit.windowMs;
  const maxFailures = options.maxFailures ?? config.loginRateLimit.maxFailures;
  const maxFailuresPerIp = options.maxFailuresPerIp ?? config.loginRateLimit.maxFailuresPerIp;

  // anahtar -> { count, resetAt }; sabit pencere, ilk hatalı denemeyle başlar
  const store = new Map();
  let nextSweep = Date.now() + windowMs;

  function active(key, now) {
    const entry = store.get(key);
    if (!entry) return null;
    if (entry.resetAt <= now) {
      store.delete(key);
      return null;
    }
    return entry;
  }

  function recordFailure(key, now) {
    const entry = active(key, now);
    if (entry) entry.count += 1;
    else store.set(key, { count: 1, resetAt: now + windowMs });
  }

  function sweep(now) {
    if (now < nextSweep) return;
    nextSweep = now + windowMs;
    for (const [key, entry] of store) if (entry.resetAt <= now) store.delete(key);
  }

  return function loginRateLimit(req, res, next) {
    const now = Date.now();
    sweep(now);

    const ip = req.ip;
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const accountKey = `hesap:${ip}|${email}`;
    const ipKey = `ip:${ip}`;

    const account = active(accountKey, now);
    const ipEntry = active(ipKey, now);
    const blocked =
      (account && account.count >= maxFailures && account) ||
      (ipEntry && ipEntry.count >= maxFailuresPerIp && ipEntry) ||
      null;

    if (blocked) {
      res.set('Retry-After', String(Math.max(1, Math.ceil((blocked.resetAt - now) / 1000))));
      return res.status(429).json({
        error: {
          code: 'TOO_MANY_REQUESTS',
          message: `Çok fazla başarısız giriş denemesi. Lütfen ${Math.ceil(windowMs / 60000)} dakika sonra tekrar deneyin.`,
        },
      });
    }

    res.on('finish', () => {
      if (res.statusCode !== 401) return;
      const t = Date.now();
      recordFailure(accountKey, t);
      recordFailure(ipKey, t);
    });
    return next();
  };
}

module.exports = { createLoginRateLimit };
