
require('dotenv').config();

function getOrDefault(key, def) {
  const v = process.env[key];
  return v && v.trim() !== '' ? v : def;
}

const databaseUrl = process.env.DATABASE_URL;
const jwtSecret = process.env.JWT_SECRET;

if (!databaseUrl) {
  throw new Error('DATABASE_URL belum diatur di file .env');
}

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error('JWT_SECRET wajib diisi minimal 32 karakter');
}

module.exports = {
  databaseUrl,
  jwtSecret,
  port: getOrDefault('PORT', '8080'),
  uploadDir: getOrDefault('UPLOAD_DIR', './uploads'),
};
