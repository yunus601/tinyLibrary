import { getAllBooks } from "../libs/books";
import prisma from "../libs/prisma";
import BooksGrid from "./ui/Booksgrid";

export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; sort?: string; page: string }>;
}) {
  const { query, sort, page } = (await searchParams) || {};
  const currentPage = Math.max(1, Number(page) || 1);

  const { books, totalPages } = await getAllBooks({
    page: currentPage,
    query: query || "",
    sort: sort || "",
  });

  console.log(books);

  return (
    <BooksGrid
      books={books}
      currentPage={currentPage}
      totalPages={totalPages}
      title="Books"
    />
  );
}
