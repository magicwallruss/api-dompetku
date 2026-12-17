
const authService = require('../services/authService');
const { ok } = require('../utils/response');

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrasi akun baru
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *               - email
 *               - password
 *             properties:
 *               nama:
 *                 type: string
 *                 example: Jason
 *               email:
 *                 type: string
 *                 example: jason@example.com
 *               password:
 *                 type: string
 *                 example: Password123!
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 *       400:
 *         description: Input tidak valid
 *       409:
 *         description: Email sudah digunakan
 */
async function register(req, res, next) {
  try {
    const { nama, email, password } = req.body;
    const user = await authService.register(nama, email, password);
    ok(res, 201, user);
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login pengguna
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: jason@example.com
 *               password:
 *                 type: string
 *                 example: Password123!
 *     responses:
 *       200:
 *         description: Login berhasil dan mengembalikan token JWT
 *       401:
 *         description: Email atau password salah
 */

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    const result = await authService.login(email, password);

    ok(res, 200, result);
  } catch (err) {
    next(err);
  }
}


/**
 * @swagger
 * /api/profile:
 *   get:
 *     summary: Melihat profil pengguna
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil berhasil ditampilkan
 *       401:
 *         description: Token tidak valid atau tidak tersedia
 */
async function profile(req, res, next) {
  try {
    const user = await authService.profile(req.userId);
    ok(res, 200, user);
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/profile:
 *   put:
 *     summary: Memperbarui profil pengguna
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *               - email
 *             properties:
 *               nama:
 *                 type: string
 *                 example: Jason
 *               email:
 *                 type: string
 *                 example: jasonbaru@example.com
 *     responses:
 *       200:
 *         description: Profil berhasil diperbarui
 *       401:
 *         description: Token tidak valid
 */
async function updateProfile(req, res, next) {
  try {
    const { nama, email } = req.body;
    await authService.updateProfile(req.userId, nama, email);
    ok(res, 200, { message: 'profil berhasil diperbarui' });
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/profile/password:
 *   put:
 *     summary: Mengubah password pengguna
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - password_lama
 *               - password_baru
 *             properties:
 *               password_lama:
 *                 type: string
 *                 example: Password123!
 *               password_baru:
 *                 type: string
 *                 example: PasswordBaru123!
 *     responses:
 *       200:
 *         description: Password berhasil diperbarui
 *       401:
 *         description: Token tidak valid atau password lama salah
 */
async function updatePassword(req, res, next) {
  try {
    const { password_lama, password_baru } = req.body;
    await authService.updatePassword(req.userId, password_lama, password_baru);
    ok(res, 200, { message: 'password berhasil diperbarui' });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, profile, updateProfile, updatePassword };
