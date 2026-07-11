import { getAllBooks } from "../libs/books";
import BooksGrid from "./ui/Booksgrid";

export default async function BooksPage() {
  const books = await getAllBooks();

  console.log(books);

  return <BooksGrid books={books} title="Books" />;
}
