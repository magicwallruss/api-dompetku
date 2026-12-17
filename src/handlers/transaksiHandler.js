
const transaksiService = require('../services/transaksiService');
const { ok, paginated } = require('../utils/response');
const { parseId } = require('../utils/validate');

/**
 * @swagger
 * /api/transaksi:
 *   get:
 *     summary: Menampilkan daftar transaksi pengguna
 *     tags: [Transaksi]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Mencari transaksi berdasarkan kategori
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Nomor halaman
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Jumlah data per halaman
 *     responses:
 *       200:
 *         description: Daftar transaksi berhasil ditampilkan
 *       401:
 *         description: Token tidak valid atau tidak tersedia
 */
async function list(req, res, next) {
  try {
    const result = await transaksiService.list(req.userId, req.query);

    paginated(
      res,
      200,
      result.data,
      result.pagination.page,
      result.pagination.limit,
      result.pagination.total
    );
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/transaksi/{id}:
 *   get:
 *     summary: Menampilkan detail transaksi
 *     tags: [Transaksi]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID transaksi
 *     responses:
 *       200:
 *         description: Detail transaksi berhasil ditampilkan
 *       401:
 *         description: Token tidak valid
 *       403:
 *         description: Tidak memiliki akses ke transaksi ini
 *       404:
 *         description: Transaksi tidak ditemukan
 */
async function getById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    const result = await transaksiService.getById(id, req.userId);
    ok(res, 200, result);
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/transaksi:
 *   post:
 *     summary: Menambahkan transaksi baru
 *     tags: [Transaksi]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - jenis
 *               - kategori
 *               - jumlah
 *               - tanggal
 *             properties:
 *               jenis:
 *                 type: string
 *                 enum: [pemasukan, pengeluaran]
 *                 example: pemasukan
 *               kategori:
 *                 type: string
 *                 maxLength: 50
 *                 example: Gaji
 *               jumlah:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 5000000
 *               tanggal:
 *                 type: string
 *                 format: date
 *                 example: '2026-12-17'
 *               keterangan:
 *                 type: string
 *                 example: Gaji bulanan
 *     responses:
 *       201:
 *         description: Transaksi berhasil ditambahkan
 *       400:
 *         description: Input tidak valid
 *       401:
 *         description: Token tidak valid
 */
async function create(req, res, next) {
  try {
    const result = await transaksiService.create(req.userId, req.body);
    ok(res, 201, result);
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/transaksi/{id}:
 *   put:
 *     summary: Memperbarui transaksi
 *     tags: [Transaksi]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID transaksi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - jenis
 *               - kategori
 *               - jumlah
 *               - tanggal
 *             properties:
 *               jenis:
 *                 type: string
 *                 enum: [pemasukan, pengeluaran]
 *                 example: pengeluaran
 *               kategori:
 *                 type: string
 *                 maxLength: 50
 *                 example: Makanan
 *               jumlah:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 50000
 *               tanggal:
 *                 type: string
 *                 format: date
 *                 example: '2026-12-17'
 *               keterangan:
 *                 type: string
 *                 example: Makan siang
 *     responses:
 *       200:
 *         description: Transaksi berhasil diperbarui
 *       400:
 *         description: Input tidak valid
 *       401:
 *         description: Token tidak valid
 *       403:
 *         description: Tidak memiliki akses ke transaksi ini
 *       404:
 *         description: Transaksi tidak ditemukan
 */
async function update(req, res, next) {
  try {
    const id = parseId(req.params.id);
    const result = await transaksiService.update(id, req.userId, req.body);
    ok(res, 200, result);
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/transaksi/{id}:
 *   delete:
 *     summary: Menghapus transaksi
 *     tags: [Transaksi]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID transaksi
 *     responses:
 *       200:
 *         description: Transaksi berhasil dihapus
 *       401:
 *         description: Token tidak valid
 *       403:
 *         description: Tidak memiliki akses ke transaksi ini
 *       404:
 *         description: Transaksi tidak ditemukan
 */
async function remove(req, res, next) {
  try {
    const id = parseId(req.params.id);
    const result = await transaksiService.remove(id, req.userId);
    ok(res, 200, result);
  } catch (err) {
    next(err);
  }
}

module.exports = { list, getById, create, update, remove };
