const crypto = require('crypto');

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?/';

function generatePassword(length = 16, options = {}) {
  const { useUpper = true, useLower = true, useDigits = true, useSymbols = true } = options;
  let charset = '';
  const required = [];
  if (useUpper) { charset += UPPER; required.push(randomChar(UPPER)); }
  if (useLower) { charset += LOWER; required.push(randomChar(LOWER)); }
  if (useDigits) { charset += DIGITS; required.push(randomChar(DIGITS)); }
  if (useSymbols) { charset += SYMBOLS; required.push(randomChar(SYMBOLS)); }
  if (!charset) throw new Error('At least one character set must be enabled');
  const remaining = Array.from({ length: Math.max(length, required.length) - required.length }, () => randomChar(charset));
  return shuffle([...required, ...remaining]).join('');
}

function randomChar(charset) {
  const bytes = crypto.randomBytes(charset.length);
  return charset[bytes[0] % charset.length];
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const length = parseInt(args[0], 10) || 16;
  const noSymbols = args.includes('--no-symbols');
  const noDigits = args.includes('--no-digits');
  console.log(generatePassword(length, { useSymbols: !noSymbols, useDigits: !noDigits }));
}

module.exports = { generatePassword };
