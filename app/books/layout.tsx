import { ReactNode } from "react";
import { getCategories } from "../libs/categories";
import Navbar from "./ui/Navbar";

interface BookLayoutProps {
  children: ReactNode;
}

export default function BookLayout({ children }: BookLayoutProps) {
  const Categories = getCategories();

  return (
    <div className="relative flex flex-col min-h-screen md:flex-row">
      <Navbar Categories={Categories} />
      <main className="flex-1 p-4 md:ml-64">{children}</main>
    </div>
  );
}
