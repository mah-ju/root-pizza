import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.pizza.createMany({
    data: [
      {
        name: 'Siciliana',
        description: 'Bacon, mussarela e azeitonas',
        image:
          'https://firebasestorage.googleapis.com/v0/b/pizzaria-cd3fb.firebasestorage.app/o/siciliana.jpg?alt=media&token=2f63d110-1c6f-4457-8a6e-186872230719',
        price: 32.5,
      },
      {
        name: 'Napolitana',
        description: 'Bacon, champignon e pimentão',
        image:
          'https://firebasestorage.googleapis.com/v0/b/pizzaria-cd3fb.firebasestorage.app/o/tandoori.jpg?alt=media&token=9dd14e6f-15f2-40db-9ffb-c3f4e95cef94',
        price: 38.5,
      },

      {
        name: 'Tropical',
        description: 'Peperoni, champignon, abacaxi e pimentão',
        image:
          'https://firebasestorage.googleapis.com/v0/b/pizzaria-cd3fb.firebasestorage.app/o/tropical.png?alt=media&token=f72abd96-b1e0-43b6-a206-6abbb9e0ef34',
        price: 35.8,
      },
    ],
  });

  console.log('Pizzas inseridas com sucesso! 🍕');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => void prisma.$disconnect());
