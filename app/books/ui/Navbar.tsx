"use client";
import NavLink from "../categories/ui/NavLink";
import { usePathname } from "next/navigation";
import { Category } from "@/app/types";

interface NavbarProps {
  Categories: Category[];
}

export default function Navbar({ Categories }: NavbarProps) {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 z-10 w-full border-b border-gray-200 bg-white lg:fixed lg:top-1/2 lg:w-64 lg:-translate-y-1/2 lg:border-none">
      <div className="relative">
        <nav className="w-full overflow-x-auto scrollbar-hide lg:overflow-visible">
          <ul className="flex gap-1 px-4 py-3 whitespace-nowrap lg:flex-col lg:gap-0 lg:p-0 lg:space-y-3">
            <NavLink href="/books" pathname={pathname}>
              All
            </NavLink>
            {Categories.map((item) => (
              <NavLink
                href={`/books/categories/${item.slug}`}
                key={item.id}
                pathname={pathname}
              >
                {item.label}
              </NavLink>
            ))}
          </ul>
        </nav>
        {/* Fading edge/gradient for horizontal scroll hint on mobile */}
        <div className="pointer-events-none absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-white to-transparent lg:hidden" />
      </div>
    </aside>
  );
}
