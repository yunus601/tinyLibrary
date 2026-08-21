"use client";
import Image from "next/image";
import Link from "next/link";
import Pill from "./Pill";
import { FaRegHeart } from "react-icons/fa";
import { Book } from "@/app/types";
import { motion, Variants } from "motion/react";

interface BooksCardProps {
  book: Book;

  index?: number;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.5,
      ease: "easeInOut",
    },
  }),
};

export default function BooksCard({ book, index }: BooksCardProps) {
  return (
    <motion.div
      initial="hidden"
      variants={cardVariants}
      whileInView="show"
      viewport={{ once: true }}
      custom={index}
    >
      <Link
        href={`/books/${book.id}`}
        className="block group hover:shadow-[0_5px_12px_rgba(0,0,0,0.1)] hover:-translate-y-[3px] transition-all"
      >
        <div
          className="overflow-hidden transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg"
          role="article"
        >
          <div className="relative aspect-square">
            <Image
              width={360}
              height={360}
              src={book.image || "/hero-image-square.png"}
              alt={book.name}
              className="absolute inset-0 object-cover w-full h-full"
            />
          </div>
          <div className="p-4">
            <div className="flex justify-between mb-2 min-h-[3.5rem]">
              <h2 className="text-[24px] font-semibold text-gray-800 line-clamp-2">
                {book.name}
              </h2>
            </div>
            <p className="text-gray-800 text-[20px] line-clamp-2 min-h-[2.5rem] leading-[1.25rem]">
              {book.author}
            </p>
            <div className="mt-2">
              <Pill>{book.category}</Pill>
            </div>
            <div className="flex items-center mt-2 text-gray-600">
              <FaRegHeart
                className="w-5 h-5 mr-1 text-gray-400"
                aria-hidden="true"
              />
              <span>{book.likes}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
