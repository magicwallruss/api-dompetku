
const { InvalidFileTypeError } = require('../utils/upload');
const { AppError, NotFoundError, ConflictError } = require('../errors');

function errorHandler(err, req, res, next) {
  if (err instanceof InvalidFileTypeError) {
    return res.status(400).json({
      error: {
        message: err.message,
        code: 'BAD_REQUEST',
      },
    });
  }

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      error: {
        message: 'form tidak valid atau file terlalu besar',
        code: 'BAD_REQUEST',
      },
    });
  }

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
