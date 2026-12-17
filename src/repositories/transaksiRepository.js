
const prisma = require('../db');

const kolom = {
  id: true,
  user_id: true,
  jenis: true,
  kategori: true,
  jumlah: true,
  tanggal: true,
  keterangan: true,
};

function formatTransaksi(data) {
  if (!data) return null;

  return {
    ...data,
    jumlah: Number(data.jumlah),
    tanggal: data.tanggal.toISOString().slice(0, 10),
  };
}

function buildWhere(userId, q) {
  const where = { user_id: userId };

  if (q) {
    where.kategori = {
      contains: q,
      mode: 'insensitive',
    };
  }

  return where;
}

async function create(data) {
  const transaksi = await prisma.transaksi.create({
    data,
    select: kolom,
  });

  return formatTransaksi(transaksi);
}

async function findAllByUser(userId, q, skip, take) {
  const transaksi = await prisma.transaksi.findMany({
    where: buildWhere(userId, q),
    select: kolom,
    orderBy: [
      { tanggal: 'desc' },
      { id: 'desc' },
    ],
    skip,
    take,
  });

  return transaksi.map(formatTransaksi);
}

async function countByUser(userId, q) {
  return prisma.transaksi.count({
    where: buildWhere(userId, q),
  });
}

async function findById(id) {
  const transaksi = await prisma.transaksi.findUnique({
    where: { id },
    select: kolom,
  });

  return formatTransaksi(transaksi);
}

async function update(id, data) {
  const transaksi = await prisma.transaksi.update({
    where: { id },
    data,
    select: kolom,
  });

  return formatTransaksi(transaksi);
}

async function remove(id) {
  await prisma.transaksi.delete({
    where: { id },
  });
}

module.exports = {
  create,
  findAllByUser,
  countByUser,
  findById,
  update,
  remove,
};
