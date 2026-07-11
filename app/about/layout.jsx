import Image from "next/image";

export default function Aboutlayout({ children }) {
  return (
    <main>
      <section className="md:px-36 px-6 py-4 items-center space-y-16  ">
        {children}
      </section>
      <div className="flex justify-center mt-12 pb-8">
        <Image
          src="/tinylibrary-logo.png"
          alt="logo"
          width={200}
          height={200}
          className="hidden md:block"
        />
      </div>
    </main>
  );
}
