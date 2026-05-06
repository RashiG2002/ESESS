const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding doctors...');

  const password = await bcrypt.hash('password123', 10);

  const doctors = [
    { name: 'John Doe', email: 'john@esess.com', specialization: 'Cardiologist' },
    { name: 'Sarah Smith', email: 'sarah@esess.com', specialization: 'Neurologist' },
    { name: 'Michael Chen', email: 'michael@esess.com', specialization: 'Pediatrician' },
    { name: 'Emma Wilson', email: 'emma@esess.com', specialization: 'Dermatologist' },
    { name: 'David Miller', email: 'david@esess.com', specialization: 'Orthopedic Surgeon' },
  ];

  for (const doc of doctors) {
    const user = await prisma.user.upsert({
      where: { email: doc.email },
      update: {},
      create: {
        name: doc.name,
        email: doc.email,
        password,
        role: 'DOCTOR',
      },
    });

    await prisma.doctorProfile.upsert({
      where: { userId: user.id },
      update: { specialization: doc.specialization },
      create: {
        userId: user.id,
        specialization: doc.specialization,
      },
    });
    
    console.log(`Created doctor: ${doc.name} - ${doc.specialization}`);
  }

  // Create an Admin account
  await prisma.user.upsert({
    where: { email: 'admin@esess.com' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@esess.com',
      password,
      role: 'ADMIN',
    },
  });
  console.log('Created admin account: admin@esess.com / password123');

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
