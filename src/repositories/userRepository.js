const prisma = require('../db');

async function create(user) {
  return prisma.user.create({
    data: {
      nama: user.nama,
      email: user.email,
      password: user.password,
    },
    select: {
      id: true,
      nama: true,
      email: true,
      password: true,
    },
  });
}

async function findByEmail(email) {
  return prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      nama: true,
      email: true,
      password: true,
    },
  });
}

async function findById(id) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      nama: true,
      email: true,
      password: true,
    },
  });
}

module.exports = {
  create,
  findByEmail,
  findById,
};