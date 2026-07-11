import Link from "next/link";
import clsx from "clsx";

export default function NavLink({ href, children, pathname }) {
  return (
    <li className="text-sm uppercase list-none">
      <Link
        href={href}
        className={clsx(
          "px-4 py-2 transition-colors rounded-md cursor-pointer hover:text-orange-accent",
          { "text-orange-500": pathname.startsWith(href) },
        )}
      >
        {children}
      </Link>
    </li>
  );
}
