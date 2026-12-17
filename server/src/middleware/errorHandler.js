'use strict';
const AppError = require('../utils/AppError');

/** pg sürücüsünün VT hatası: 5 karakterli SQLSTATE kodu ve önem derecesi taşır. */
const isDatabaseError = (err) => typeof err.code === 'string' && /^[0-9A-Z]{5}$/.test(err.code) && 'severity' in err;

const CLIENT_ERRORS = {
  400: ['BAD_REQUEST', 'İstek okunamadı: adres veya gövde geçersiz.'],
  404: ['NOT_FOUND', 'Kayıt bulunamadı.'],
  415: ['UNSUPPORTED_MEDIA_TYPE', 'İstek gövdesinin kodlaması desteklenmiyor (UTF-8 JSON bekleniyor).'],
};

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    const body = { code: err.code, message: err.message };
    if (err.details) body.details = err.details;
    return res.status(err.status).json({ error: body });
  }

  // Bozuk JSON gövdesi
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { code: 'INVALID_JSON', message: 'İstek gövdesi geçerli bir JSON değil.' } });
  }

  // Gövde boyut sınırı (express.json limit: 1mb) aşıldı (#103)
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: { code: 'PAYLOAD_TOO_LARGE', message: 'İstek gövdesi çok büyük (en fazla 1 MB).' } });
  }

  // PostgreSQL hataları (#72): doğrulamadan kaçan girdi 500 yerine istemci hatası olarak döner
  if (isDatabaseError(err)) {
    // 22xxx: veri hatası (aralık dışı tarih/sayı, geçersiz metin biçimi)
    if (err.code.startsWith('22')) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Gönderilen veriler geçersiz.' } });
    }
    // 23503: ilişkili kayıt (proje, görev, kullanıcı) istek sürerken silindi
    if (err.code === '23503') {
      return res.status(409).json({
        error: { code: 'CONFLICT', message: 'İlgili kayıt bulunamadı veya silinmiş. Sayfayı yenileyip tekrar deneyin.' },
      });
    }
  }

  // Express / body-parser istemci hataları (#72): bozuk URL kodlaması (%E0%A4), desteklenmeyen charset vb.
  const status = err.status || err.statusCode;
  if (Number.isInteger(status) && status >= 400 && status < 500) {
    const [code, message] = CLIENT_ERRORS[status] || CLIENT_ERRORS[400];
    return res.status(status).json({ error: { code, message } });
  }

  // Beklenmeyen hata: ayrıntı istemciye sızdırılmaz
  if (process.env.NODE_ENV !== 'test') console.error(err);
  return res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Beklenmeyen bir sunucu hatası oluştu.' } });
}

module.exports = errorHandler;
