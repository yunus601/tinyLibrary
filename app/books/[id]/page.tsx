import { getAllBooks } from "../../libs/books";
import Image from "next/image";
import { FaRegHeart } from "react-icons/fa";
import Pill from "../ui/Pill";
import { notFound } from "next/navigation";

interface BookDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function BookDetails({ params }: BookDetailsProps) {
  const { id: rawId } = await params;
  const id = parseInt(rawId, 10);

  if (isNaN(id)) {
    notFound();
  }

  const books = await getAllBooks();
  const book = books.find((book) => book.id === id);

  if (!book) {
    notFound();
  }

  return (
    <div className="w-full overflow-none flex flex-col items-start md:flex-row md:items-center md:gap-8">
      <Image
        width={360}
        height={360}
        src="/hero-image-square.png"
        alt="hero image"
        className="object-cover w-[360px] h-[360px] block md:hidden rounded-sm shadow-md"
      />

      {/* desktop */}
      <Image
        width={660}
        height={660}
        src="/hero-image-square.png"
        alt="hero image"
        className="object-cover w-[660px] h-[660px] rounded-md shadow-md hidden md:block"
      />
      <div className="flex flex-col gap-4 md:flex-row items-start justify-between">
        <div className="flex items-center mt-2 text-gray-600">
          <FaRegHeart
            className="w-5 h-5 mr-1 text-gray-400"
            aria-hidden="true"
          />
          <span>{book.likes}</span>
        </div>
        <h2 className="text-[24px] font-semibold text-gray-800 line-clamp-2">
          {book.name}
        </h2>
        <Pill>{book.category}</Pill>
        <p className="text-gray-800 text-[20px] line-clamp-2 min-h-[2.5rem] leading-[1.25rem]">
          {book.author}
        </p>
        <time className="italic font-extralight text-gray-600">
          Added on {book.dateAdded.slice(0, 10).replaceAll("-", "/")}
        </time>
      </div>
    </div>
  );
}
