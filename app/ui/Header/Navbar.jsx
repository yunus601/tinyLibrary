"use client";
import Link from "next/link";
import Image from "next/image";
import NavLink from "./Navlink";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="flex justify-between px-6 mx-auto items-center max-w-7xl py-4">
      <Link href="/">
        <Image
          src="/tinylibrary-logo.png"
          alt="tiny library logo"
          width={80}
          height={55}
          className="cursor-pointer object-cover"
        />
      </Link>
      <ul className="flex items-center gap-1.5 uppercase">
        <NavLink href="/books" pathname={pathname}>
          books
        </NavLink>
        <NavLink href="/about" pathname={pathname}>
          about
        </NavLink>
      </ul>
    </nav>
  );
}
