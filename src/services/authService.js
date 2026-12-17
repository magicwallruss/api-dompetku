
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config');
const userRepository = require('../repositories/userRepository');

const {
  InvalidInputError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} = require('../errors');

function toSafeUser(user) {
  return {
    id: user.id,
    nama: user.nama,
    email: user.email,
  };
}

function validasiEmail(email) {
  if (
    typeof email !== 'string' ||
    email.length > 150 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    throw new InvalidInputError('format email tidak valid');
  }

  return email.trim().toLowerCase();
}

async function register(nama, email, password) {
  if (typeof nama !== 'string' || !nama.trim()) {
    throw new InvalidInputError('nama wajib diisi');
  }

  nama = nama.trim();

  if (nama.length > 100) {
    throw new InvalidInputError('nama maksimal 100 karakter');
  }

  email = validasiEmail(email);

  if (typeof password !== 'string' || password.length < 6) {
    throw new InvalidInputError('password minimal 6 karakter');
  }

  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw new InvalidInputError('password terlalu panjang');
  }

  const existing = await userRepository.findByEmail(email);

  if (existing) {
    throw new ConflictError('email sudah terdaftar');
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await userRepository.create({
    nama,
    email,
    password: hashed,
  });

  return toSafeUser(user);
}

async function login(email, password) {
  email = validasiEmail(email);

  if (typeof password !== 'string' || !password) {
    throw new InvalidInputError('password wajib diisi');
  }

  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new UnauthorizedError();
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new UnauthorizedError();
  }

  const token = generateToken(user.id);

  return {
    token,
    user: toSafeUser(user),
  };
}

async function profile(userId) {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new NotFoundError();
  }

  return toSafeUser(user);
}

async function updateProfile(userId, nama, email) {
  if (!nama || !email) {
    throw new InvalidInputError('gagal memperbarui profil');
  }

  await userRepository.updateProfile(userId, nama, email);
}

async function updatePassword(userId, passwordLama, passwordBaru) {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new NotFoundError();
  }

  const match = await bcrypt.compare(passwordLama, user.password);

  if (!match) {
    throw new InvalidInputError(
      'password lama salah atau password baru terlalu pendek'
    );
  }

  if (!passwordBaru || passwordBaru.length < 6) {
    throw new InvalidInputError(
      'password lama salah atau password baru terlalu pendek'
    );
  }

  const hashed = await bcrypt.hash(passwordBaru, 10);

  await userRepository.updatePassword(userId, hashed);
}

function generateToken(userId) {
  return jwt.sign(
    { sub: userId },
    config.jwtSecret,
    {
      algorithm: 'HS256',
      expiresIn: '24h',
    }
  );
}

module.exports = {
  register,
  login,
  profile,
  updateProfile,
  updatePassword,
};
