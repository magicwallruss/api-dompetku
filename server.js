
const app = require('./src/app');
const config = require('./src/config');
const prisma = require('./src/db');

async function main() {
  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;

    console.log('berhasil terhubung ke PostgreSQL');
  } catch (err) {
    console.error('gagal konek ke database:', err.message);
    await prisma.$disconnect();
    process.exit(1);
  }

  const server = app.listen(config.port, () => {
    console.log(`server berjalan di port ${config.port}`);
  });

  // graceful shutdown
  const shutdown = async () => {
    console.log('server dimatikan dengan aman');

    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main();
