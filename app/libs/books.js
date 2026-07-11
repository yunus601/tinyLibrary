import books from "../data/books.json";
export async function getAllBooks() {
  if (books) return books;
}
