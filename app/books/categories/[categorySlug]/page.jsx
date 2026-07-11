import { getAllBooks } from "../../../libs/books";
import { getCategoryBySlug } from "../../../libs/categories";
import BooksGrid from "../../ui/Booksgrid";

export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  const books = await getAllBooks();

  const filteredBooks = books.filter((book) => book.category === category.slug);
  console.log(filteredBooks);

  return <BooksGrid title={category.label} books={filteredBooks} />;
}
