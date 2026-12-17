
const transaksiRepository = require('../repositories/transaksiRepository');
const { normalizePagination } = require('../utils/pagination');
const { validate } = require('../utils/validate');

const {
  InvalidInputError,
  NotFoundError,
  ForbiddenError,
} = require('../errors');

const aturanTransaksi = {
  jenis: {
    tipe: 'pilihan',
    opsi: ['pemasukan', 'pengeluaran'],
  },
  kategori: {
    tipe: 'teks',
    maks: 50,
  },
  jumlah: {
    tipe: 'number',
    min: 0.01,
    max: 9999999999.99,
  },
  tanggal: {
    tipe: 'tanggal',
  },
  keterangan: {
    tipe: 'teks',
    wajib: false,
  },
};

async function list(userId, query) {
  const { page, limit, skip } = normalizePagination(query);

  const q = query.q || '';

  if (typeof q !== 'string') {
    throw new InvalidInputError('parameter pencarian tidak valid');
  }

  const [data, total] = await Promise.all([
    transaksiRepository.findAllByUser(userId, q, skip, limit),
    transaksiRepository.countByUser(userId, q),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

async function authorizeOwner(id, userId) {
  const transaksi = await transaksiRepository.findById(id);

  if (!transaksi) {
    throw new NotFoundError('transaksi tidak ditemukan');
  }

  if (transaksi.user_id !== userId) {
    throw new ForbiddenError('tidak memiliki akses ke transaksi ini');
  }

  return transaksi;
}

async function getById(id, userId) {
  return authorizeOwner(id, userId);
}

async function create(userId, input) {
  const data = validate(input, aturanTransaksi);

  return transaksiRepository.create({
    ...data,
    user_id: userId,
  });
}

async function update(id, userId, input) {
  await authorizeOwner(id, userId);

  const data = validate(input, aturanTransaksi);

  return transaksiRepository.update(id, data);
}

async function remove(id, userId) {
  await authorizeOwner(id, userId);

  await transaksiRepository.remove(id);

  return { message: 'transaksi berhasil dihapus' };
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};
