import BooksCard from "./Bookscard";
import { Book } from "@/app/types";
import SearchBar from "./Search";
import Sort from "./Sort";
import BooksPagination from "./BooksPagination";

interface BooksGridProps {
  books: Book[];
  title: string;
  currentPage: number;
  totalPages: number;
}

export default function BooksGrid({
  books,
  title,
  currentPage,
  totalPages,
}: BooksGridProps) {
  return (
    <div className="container mx-auto space-y-8 py-4 sm:py-6 md:space-y-10 md:py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          <SearchBar />
          <Sort />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {books.map((book, index) => (
          <BooksCard key={book.id} book={book} index={index} />
        ))}
      </div>
      <BooksPagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
}
