import { ReactNode } from "react";
import { getCategories } from "../libs/categories";
import Navbar from "./ui/Navbar";

interface BookLayoutProps {
  children: ReactNode;
}

export default async function BookLayout({ children }: BookLayoutProps) {
  const Categories = await getCategories();

  return (
    <div className="relative flex min-h-screen flex-col lg:flex-row">
      <Navbar Categories={Categories} />
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:ml-64 lg:p-8">{children}</main>
    </div>
  );
}
