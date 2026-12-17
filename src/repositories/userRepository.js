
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

async function updateProfile(id, nama, email) {
  try {
    return await prisma.user.update({
      where: { id },
      data: {
        nama,
        email,
      },
    });
  } catch (error) {
    if (error.code === 'P2002') {
      const { ConflictError } = require('../errors');
      throw new ConflictError('email sudah digunakan oleh pengguna lain');
    }

    throw error;
  }
}

async function updatePassword(id, hashedPassword) {
  return prisma.user.update({
    where: { id },
    data: {
      password: hashedPassword,
    },
  });
}

module.exports = {
  create,
  findByEmail,
  findById,
  updateProfile,
  updatePassword,
};
