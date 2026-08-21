import prisma from "./prisma";
import categoriesData from "../data/categories.json";
import { Category } from "../types";

export async function getCategories(): Promise<Category[]> {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { id: "asc" },
    });
    if (categories && categories.length > 0) {
      return categories.map((c) => ({
        id: c.id,
        slug: c.slug,
        label: c.label,
      }));
    }
  } catch (error) {
    console.error("Error fetching categories from database, using fallback data:", error);
  }
  return categoriesData as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  try {
    const category = await prisma.category.findUnique({
      where: { slug },
    });
    if (category) {
      return {
        id: category.id,
        slug: category.slug,
        label: category.label,
      };
    }
  } catch (error) {
    console.error("Error fetching category by slug from database, using fallback data:", error);
  }
  return (categoriesData as Category[]).find((category) => category.slug === slug);
}
