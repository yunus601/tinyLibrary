import Image from "next/image";
import { ReactNode } from "react";

interface AboutLayoutProps {
  children: ReactNode;
}

export default function AboutLayout({ children }: AboutLayoutProps) {
  return (
    <main>
      <section className="space-y-12 px-5 py-6 sm:px-6 md:space-y-16 lg:px-36">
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
