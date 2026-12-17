
const jwt = require('jsonwebtoken');
const config = require('../config');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';

  if (!header) {
    return res.status(401).json({
      error: {
        message: 'token tidak ditemukan',
        code: 'UNAUTHORIZED',
      },
    });
  }

  // Token harus menggunakan format Bearer
  const match = header.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    return res.status(401).json({
      error: {
        message: 'format token tidak valid',
        code: 'UNAUTHORIZED',
      },
    });
  }

  const token = match[1].trim();

  try {
    const payload = jwt.verify(token, config.jwtSecret, {
      algorithms: ['HS256'],
    });

    // Pastikan payload dan ID pengguna valid
    const userId = Number(payload.sub);

    if (
      !payload ||
      typeof payload !== 'object' ||
      !Number.isSafeInteger(userId) ||
      userId <= 0
    ) {
      return res.status(401).json({
        error: {
          message: 'identitas pengguna tidak valid',
          code: 'UNAUTHORIZED',
        },
      });
    }

    req.userId = userId;

    next();
  } catch (err) {
    return res.status(401).json({
      error: {
        message: 'token tidak valid atau sudah kedaluwarsa',
        code: 'UNAUTHORIZED',
      },
    });
  }
}

module.exports = { requireAuth };
