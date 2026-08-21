import "dotenv/config";
import prisma from "../app/libs/prisma";
import categoriesData from "../app/data/categories.json";
import booksData from "../app/data/books.json";

async function main() {
  console.log("Seeding database...");

  // Seed Categories
  for (const cat of categoriesData) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { label: cat.label },
      create: {
        id: cat.id,
        slug: cat.slug,
        label: cat.label,
      },
    });
  }
  console.log(`Seeded ${categoriesData.length} categories.`);

  // Seed Books
  for (const book of booksData) {
    await prisma.book.upsert({
      where: { id: book.id },
      update: {
        name: book.name,
        author: book.author,
        likes: book.likes,
        image: book.image,
        category: book.category,
        dateAdded: new Date(book.dateAdded),
      },
      create: {
        id: book.id,
        name: book.name,
        author: book.author,
        likes: book.likes,
        image: book.image,
        category: book.category,
        dateAdded: new Date(book.dateAdded),
      },
    });
  }
  console.log(`Seeded ${booksData.length} books.`);
  console.log("Seeding finished successfully.");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
