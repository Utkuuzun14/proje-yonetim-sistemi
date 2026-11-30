'use strict';
const { z } = require('zod');

const FORMAT = 'Tarih YYYY-AA-GG biçiminde olmalıdır.';
const YEAR_MESSAGE = 'Geçersiz tarih: yıl 0001 ile 9999 arasında olmalıdır.';

/**
 * PostgreSQL DATE türü 0. yılı tanımaz: "0000-01-01" zod'un ISO tarih kontrolünden geçer ama sorguda
 * "date/time field value out of range" hatasıyla 500'e yol açar (#72). Takvimde olmayan gün (02-30) zod'da elenir.
 */
const hasValidYear = (s) => typeof s !== 'string' || !s.startsWith('0000');

/** YYYY-AA-GG biçiminde, takvimde var olan ve VT'nin kabul ettiği tarih. */
const isoDate = (message = FORMAT) => z.iso.date({ error: message }).refine(hasValidYear, YEAR_MESSAGE);

module.exports = { isoDate, hasValidYear, YEAR_MESSAGE };
