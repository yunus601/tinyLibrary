import Image from "next/image";
import Link from "next/link";

export default function Homepage() {
  return (
    <main>
      <section className="flex flex-col items-center justify-between gap-8 px-5 py-8 mx-auto sm:px-6 md:py-12 lg:flex-row lg:gap-12 max-w-7xl">
        <div className="w-full flex-1 space-y-6 lg:max-w-xl">
          <h1 className="text-4xl font-bold sm:text-5xl md:text-[56px]">
            Find&nbsp;your next favourite book
          </h1>
          <p className="text-lg leading-8 text-gray-600 md:text-[24px] lg:text-[28px]">
            A cosy corner of the web where readers&nbsp;discover hand‑picked titles
            across every genre, from timeless classics to hidden indie gems.
          </p>

          <div className="flex gap-8">
            <Link
              href="/books"
              className="px-6 py-3 text-black transition duration-100 bg-white border-2 border-black hover:bg-black hover:text-white"
            >
              Browse books
            </Link>
          </div>
        </div>
        <Image
          src="/hero-image.png"
          className="h-auto w-full max-w-[500px] rounded-lg"
          alt="Hero Image"
          width={729}
          height={729}
        />
      </section>
    </main>
  );
}
