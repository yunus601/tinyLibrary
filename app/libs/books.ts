import booksData from "../data/books.json";
import { Book } from "../types";

const books: Book[] = booksData as Book[];

export async function getAllBooks(): Promise<Book[]> {
  return books;
}

export async function getBookById(id: number): Promise<Book | undefined> {
  return books.find((book) => book.id === id);
}
