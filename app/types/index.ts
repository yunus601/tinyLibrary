export interface Book {
  id: number;
  name: string;
  author: string;
  likes: number;
  image: string;
  category: string;
  dateAdded: string;
}

export interface Category {
  id: number;
  slug: string;
  label: string;
}
