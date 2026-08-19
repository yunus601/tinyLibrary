import categoriesData from "../data/categories.json";
import { Category } from "../types";

const categories: Category[] = categoriesData as Category[];

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const category = categories.find((category) => category.slug === slug);
  return category;
}
