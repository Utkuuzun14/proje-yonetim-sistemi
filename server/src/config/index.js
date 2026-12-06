'use strict';
const path = require('path');
require('dotenv').config({ quiet: true });

const env = process.env.NODE_ENV || 'development';

const config = {
  env,
  port: Number(process.env.PORT) || 5000,
  databaseUrl: process.env.DATABASE_URL || 'postgresql://admin:password@localhost:5433/sektech',
  jwt: {
    secret: process.env.JWT_SECRET || (env === 'production' ? undefined : 'dev-jwt-secret-key-sektech-2026'),
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  },
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS) || 12, // SRS FR-02: en az 12
  loginRateLimit: {
    // SRS 4.2/5: 15 dakikada en fazla 5 başarısız giriş denemesi (#146: anahtar IP + e-posta)
    windowMs: Number(process.env.LOGIN_RATE_WINDOW_MS) || 15 * 60 * 1000,
    maxFailures: Number(process.env.LOGIN_RATE_MAX_FAILURES) || 5,
    // Aynı IP'nin tüm e-postalar için toplam başarısız deneme tavanı (parola püskürtmeye karşı).
    // Okul ağı gibi paylaşılan IP'de bir sınıfın yazım hataları tetiklemesin diye yüksek (#165).
    maxFailuresPerIp: Number(process.env.LOGIN_RATE_MAX_FAILURES_PER_IP) || 500,
  },
  corsOrigin: process.env.CORS_ORIGIN || '*',
  // Yüklenen dosyalar (FR-13/14): statik olarak sunulmaz, yalnız GET /api/files/:id/download ile okunur
  uploadDir: path.resolve(process.env.UPLOAD_DIR || path.join(__dirname, '..', '..', 'uploads')),
  trustProxy: process.env.TRUST_PROXY === 'true',
};

if (!config.jwt.secret) {
  throw new Error('JWT_SECRET ortam değişkeni production ortamında zorunludur.');
}

module.exports = config;
