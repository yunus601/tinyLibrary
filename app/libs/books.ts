import prisma from "./prisma";
import booksData from "../data/books.json";
import { Book } from "../types";

const pageSize = 12;

interface GetBookProps {
  page?: number;
  query?: string;
  sort?: string;
  category?: string;
}

export async function getAllBooks({
  page = 1,
  query,
  sort,
  category,
}: GetBookProps = {}): Promise<{ books: Book[]; totalPages: number }> {
  let orderBy;
  if (sort === "likes") {
    orderBy = { likes: "desc" as const };
  } else if (sort === "ascending") {
    orderBy = { name: "asc" as const };
  } else if (sort === "descending") {
    orderBy = { name: "desc" as const };
  } else if (sort === "category") {
    orderBy = { category: "asc" as const };
  } else {
    orderBy = { id: "asc" as const };
  }

  const where = {
    ...(category ? { category } : {}),
    ...(query
      ? {
          OR: [
            {
              name: {
                contains: query.trim(),
                mode: "insensitive" as const,
              },
            },
            {
              author: {
                contains: query.trim(),
                mode: "insensitive" as const,
              },
            },
          ],
        }
      : {}),
  };
  try {
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const [books, totalbooks] = await Promise.all([
      prisma.book.findMany({
        skip,
        take,
        orderBy,
        where,
      }),
      prisma.book.count({ where }),
    ]);

    return {
      books: books.map((b) => ({
        id: b.id,
        name: b.name,
        author: b.author,
        likes: b.likes,
        image: b.image,
        category: b.category,
        dateAdded: b.dateAdded.toISOString(),
      })),
      totalPages: Math.ceil(totalbooks / pageSize),
    };
  } catch (error) {
    console.error(
      "Error fetching books from database, using fallback data:",
      error,
    );
  }
  const fallbackBooks = (booksData as Book[]).filter((book) => {
    const matchesCategory = category ? book.category === category : true;
    const search = query?.trim().toLowerCase();
    const matchesQuery = search
      ? book.name.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search)
      : true;

    return matchesCategory && matchesQuery;
  });

  const skip = (page - 1) * pageSize;
  return {
    books: fallbackBooks.slice(skip, skip + pageSize),
    totalPages: Math.ceil(fallbackBooks.length / pageSize),
  };
}

export async function getBookById(id: number): Promise<Book | undefined> {
  try {
    const book = await prisma.book.findUnique({
      where: { id },
    });
    if (book) {
      return {
        id: book.id,
        name: book.name,
        author: book.author,
        likes: book.likes,
        image: book.image,
        category: book.category,
        dateAdded: book.dateAdded.toISOString(),
      };
    }
  } catch (error) {
    console.error(
      "Error fetching book by id from database, using fallback data:",
      error,
    );
  }
  return (booksData as Book[]).find((book) => book.id === id);
}

// export async function filterBooks(query?: string, sort?: string) {
//   try {
//     const books = await prisma.book.findMany({
//       where,
//       orderBy,
//     });
//     if (books && books.length > 0) {
//       return books.map((book) => ({
//         id: book.id,
//         name: book.name,
//         author: book.author,
//         likes: book.likes,
//         image: book.image,
//         category: book.category,
//         dateAdded: book.dateAdded.toISOString(),
//       }));
//     }
//   } catch (error) {
//     console.log(error);
//   }
//   return booksData as Book[];
// }
