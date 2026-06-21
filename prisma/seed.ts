import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const foodTypes = [
    { name: 'Сухой корм', description: 'Сухой корм для кошек', defaultIntervalHours: 6 },
    { name: 'Влажный корм', description: 'Консервы / паучи', defaultIntervalHours: 4 },
    { name: 'Лакомство', description: 'Вкусняшки и перекусы', defaultIntervalHours: 8 },
    { name: 'Натуральная еда', description: 'Мясо, рыба, домашняя еда', defaultIntervalHours: 5 },
  ];

  for (const ft of foodTypes) {
    await prisma.foodType.upsert({
      where: { id: foodTypes.indexOf(ft) + 1 },
      update: {},
      create: ft,
    });
  }

  console.log('Seed completed: food types created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
