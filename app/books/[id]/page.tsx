import { getBookById } from "../../libs/books";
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

  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-8">
      <Image
        width={600}
        height={600}
        src={book.image || "/hero-image-square.png"}
        alt={book.name}
        className="aspect-square h-auto w-full max-w-[600px] rounded-md object-cover shadow-md lg:w-3/5"
      />
      <div className="flex w-full flex-col items-start justify-between gap-4 lg:w-2/5">
        <div className="flex items-center mt-2 text-gray-600">
          <FaRegHeart
            className="w-5 h-5 mr-1 text-gray-400"
            aria-hidden="true"
          />
          <span>{book.likes}</span>
        </div>
        <h1 className="text-2xl font-semibold text-gray-800 sm:text-3xl">
          {book.name}
        </h1>
        <Pill>{book.category}</Pill>
        <p className="text-lg leading-7 text-gray-800 sm:text-[20px]">
          {book.author}
        </p>
        <time className="italic font-extralight text-gray-600">
          Added on {book.dateAdded.slice(0, 10).replaceAll("-", "/")}
        </time>
      </div>
    </div>
  );
}
