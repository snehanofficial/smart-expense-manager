import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import {
  DEFAULT_EXPENSE_CATEGORIES,
  DEFAULT_INCOME_CATEGORIES,
} from '@smart-expense-manager/contracts';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required to run the seed script.');
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function seedDefaultCategories() {
  const defaults = [...DEFAULT_EXPENSE_CATEGORIES, ...DEFAULT_INCOME_CATEGORIES];

  for (const category of defaults) {
    const existing = await prisma.category.findFirst({
      where: {
        userId: null,
        isDefault: true,
        name: category.name,
        type: category.type,
      },
    });

    if (!existing) {
      await prisma.category.create({
        data: {
          userId: null,
          isDefault: true,
          name: category.name,
          type: category.type,
        },
      });
    }
  }
}

seedDefaultCategories()
  .then(async () => {
    console.log('Seeded default expense and income categories.');
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error('Failed to seed default categories:', error);
    await prisma.$disconnect();
    process.exit(1);
  });
