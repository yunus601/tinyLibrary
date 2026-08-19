import { getAllBooks } from "../../../libs/books";
import { getCategoryBySlug } from "../../../libs/categories";
import BooksGrid from "../../ui/Booksgrid";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: Promise<{ categorySlug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const books = await getAllBooks();
  const filteredBooks = books.filter((book) => book.category === category.slug);

  return <BooksGrid title={category.label} books={filteredBooks} />;
}
