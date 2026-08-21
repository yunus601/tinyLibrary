import { getAllBooks } from "../../../libs/books";
import { getCategoryBySlug } from "../../../libs/categories";
import BooksGrid from "../../ui/Booksgrid";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<{
    query?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  const { query, sort, page } = await searchParams;
  const pageNumber = Number(page) || 1;
  const { books, totalPages } =
    (await getAllBooks({
      query,
      sort,
      page: pageNumber,
      category: categorySlug,
    })) || {};

  const currentPage = Math.max(1, Math.ceil(Number(page) || 1));

  if (!category) {
    notFound();
  }

  return (
    <BooksGrid
      title={category.label}
      books={books}
      totalPages={totalPages}
      currentPage={currentPage}
    />
  );
}
