'use strict';
const jwt = require('jsonwebtoken');
const config = require('../config');
const AppError = require('../utils/AppError');

const MAX_INT = 2147483647; // users.id SERIAL üst sınırı

/** Authorization: Bearer <token> başlığını doğrular, req.user = { id, role } ekler. */
module.exports = (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return next(AppError.unauthorized());

  try {
    // Algoritma sabit (#72): başlıktaki "alg" değeri ne olursa olsun yalnız HS256 imzası kabul edilir
    const payload = jwt.verify(token, config.jwt.secret, { algorithms: ['HS256'] });
    const id = Number(payload.sub);
    // Kimliği sayı olmayan token VT sorgusunda 500'e yol açmasın; geçersiz oturum sayılır
    if (!Number.isInteger(id) || id <= 0 || id > MAX_INT) throw new Error('Geçersiz sub');
    req.user = { id, role: payload.role };
    return next();
  } catch (e) {
    return next(AppError.unauthorized('Oturum geçersiz veya süresi dolmuş. Lütfen tekrar giriş yapın.'));
  }
};
