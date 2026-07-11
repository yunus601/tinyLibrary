import { getCategories } from "../libs/categories";
import Navbar from "./ui/Navbar";

export default function BookLayout({ children }) {
  const Categories = getCategories();

  //   console.log(Categories);

  return (
    <div className="relative flex flex-col min-h-screen md:flex-row">
      <Navbar Categories={Categories} />
      <main className="flex-1 p-4 md:ml-64">{children}</main>
    </div>
  );
}
