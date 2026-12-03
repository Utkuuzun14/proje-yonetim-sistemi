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
 * - Devam eden istekler de sayılır (#164), hem hesap hem IP tavanı için: bir hesap için `sayaç + yanıtı bekleyen istek` sınıra
 *   ulaşınca yeni istek 429 alır. Böylece aynı hesaba aynı anda gönderilen yanlış parolalar sınırı
 *   aşamaz. Farklı kullanıcıların anahtarı ayrı olduğu için okul ağında eşzamanlı girişler etkilenmez;
 *   yalnız aynı hesaba aynı anda 6. istek 429 alır.
 * Her createApp() çağrısı kendi bellek içi deposunu oluşturur (testlerde birbirini etkilemez).
 */
function createLoginRateLimit(options = {}) {
  const windowMs = options.windowMs ?? config.loginRateLimit.windowMs;
  const maxFailures = options.maxFailures ?? config.loginRateLimit.maxFailures;
  const maxFailuresPerIp = options.maxFailuresPerIp ?? config.loginRateLimit.maxFailuresPerIp;

  // anahtar -> { count, resetAt }; sabit pencere, ilk hatalı denemeyle başlar
  const store = new Map();
  // anahtar -> yanıtı henüz bitmemiş istek sayısı (#164)
  const inFlight = new Map();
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
    const pending = inFlight.get(accountKey) || 0;
    const pendingIp = inFlight.get(ipKey) || 0;
    const blocked =
      (account && account.count >= maxFailures && account) ||
      (ipEntry && ipEntry.count >= maxFailuresPerIp && ipEntry) ||
      null;
    // Sayaç dolmadı ama yanıtı bekleyen isteklerle birlikte sınıra ulaşıldı: kısa süre sonra tekrar denenebilir
    const busy =
      !blocked &&
      ((account ? account.count : 0) + pending >= maxFailures ||
        (ipEntry ? ipEntry.count : 0) + pendingIp >= maxFailuresPerIp);

    if (blocked || busy) {
      const retryAfter = blocked ? Math.ceil((blocked.resetAt - now) / 1000) : 1;
      res.set('Retry-After', String(Math.max(1, retryAfter)));
      return res.status(429).json({
        error: {
          code: 'TOO_MANY_REQUESTS',
          message: blocked
            ? `Çok fazla başarısız giriş denemesi. Lütfen ${Math.ceil(windowMs / 60000)} dakika sonra tekrar deneyin.`
            : 'Aynı anda çok fazla giriş isteği gönderildi. Lütfen birkaç saniye sonra tekrar deneyin.',
        },
      });
    }

    inFlight.set(accountKey, pending + 1);
    inFlight.set(ipKey, pendingIp + 1);
    let settled = false;
    const settle = () => {
      if (settled) return; // 'finish' ardından 'close' da gelir
      settled = true;
      for (const key of [accountKey, ipKey]) {
        const left = (inFlight.get(key) || 1) - 1;
        if (left > 0) inFlight.set(key, left);
        else inFlight.delete(key);
      }
      if (res.statusCode !== 401) return;
      const t = Date.now();
      recordFailure(accountKey, t);
      recordFailure(ipKey, t);
    };
    res.on('finish', settle);
    res.on('close', settle); // istemci bağlantıyı keserse de sayaç düşsün
    return next();
  };
}

module.exports = { createLoginRateLimit };
