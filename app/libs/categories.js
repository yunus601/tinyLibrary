import Categories from "../data/categories.json";

export function getCategories() {
  return Categories;
}

export function getCategoryBySlug(slug) {
  const category = Categories.find((category) => category.slug === slug);
  return category;
}
