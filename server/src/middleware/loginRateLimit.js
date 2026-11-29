'use strict';
const { rateLimit } = require('express-rate-limit');
const config = require('../config');

/**
 * SRS 4.2 (5): /api/auth/login için aynı IP'den pencere başına en fazla N başarısız deneme.
 * Başarılı girişler (< 400) ve 429 yanıtları sayılmaz (#146). Aşımda 429 + Retry-After başlığı döner.
 * Ara düzeltme (#146): sayaç her isteği gelişte artırır, başarılıyı yanıt bitince düşer. Yani eşzamanlı
 * girişler bitene kadar sayılır; aynı anda gelen 6. ve sonraki doğru girişler bir kez 429 alabilir,
 * tekrar denenince girer. Kalıcı kilit oluşmaz. Tam çözüm (yalnız 401 sayılır) ayrı PR'da.
 * Her createApp() çağrısı kendi sayaç deposunu oluşturur (testlerde birbirini etkilemez).
 */
function createLoginRateLimit(options = {}) {
  const windowMs = options.windowMs ?? config.loginRateLimit.windowMs;
  return rateLimit({
    windowMs,
    limit: options.maxFailures ?? config.loginRateLimit.maxFailures,
    skipSuccessfulRequests: true,
    requestWasSuccessful: (_req, res) => res.statusCode < 400 || res.statusCode === 429,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (req, res) => {
      res.status(429).json({
        error: {
          code: 'TOO_MANY_REQUESTS',
          message: `Çok fazla başarısız giriş denemesi. Lütfen ${Math.ceil(windowMs / 60000)} dakika sonra tekrar deneyin.`,
        },
      });
    },
  });
}

module.exports = { createLoginRateLimit };
