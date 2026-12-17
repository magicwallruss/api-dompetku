const { AppError, NotFoundError, ConflictError } = require('../errors');

function errorHandler(err, req, res, next) {
  // Menangani error Prisma
  if (err.code === 'P2002') {
    err = new ConflictError('data sudah digunakan');
  }

  if (err.code === 'P2025') {
    err = new NotFoundError('data tidak ditemukan');
  }

  if (err instanceof AppError || err.status) {
    return res.status(err.status).json({
      error: {
        message: err.message,
        code: err.code,
      },
    });
  }

  console.error(err);

  return res.status(500).json({
    error: {
      message: 'kesalahan server',
      code: 'INTERNAL',
    },
  });
}

module.exports = { errorHandler };