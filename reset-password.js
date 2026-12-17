
const prisma = require('./src/db');
const bcrypt = require('bcrypt');

async function main() {
  const email = 'jason.test@example.com';
  const passwordBaru = 'DompetKu123!';

  const hashedPassword = await bcrypt.hash(passwordBaru, 10);

  const user = await prisma.user.update({
    where: { email },
    data: { password: hashedPassword },
    select: {
      id: true,
      nama: true,
      email: true,
    },
  });

  console.log('Password berhasil direset!');
  console.log(user);
}

main()
  .catch((error) => {
    console.error('Gagal reset password:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
