import Image from "next/image";
import Link from "next/link";
import { CiFlag1 } from "react-icons/ci";
import { GoGlobe, GoStack } from "react-icons/go";

export default function AboutPage() {
  return (
    <>
      <div className="mb-6 flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-16">
        <Image
          src="/hero-image-square.png"
          width={600}
          height={600}
          alt="hero image"
          className="mb-2 h-auto w-full max-w-[600px] shadow-md object-cover"
        />
        <div className="flex w-full flex-col items-start border-b border-[#DDDDDD] pb-10 lg:max-w-xl lg:border-0">
          <p className="text-[14px] md:text-[16px] font-normal uppercase tracking-wider mt-0">
            About&nbsp;Tiny Library
          </p>
          <h2 className="my-2 text-[40px] font-bold leading-tight md:my-0 md:text-[56px] md:leading-normal">
            Small shelf, big impact
          </h2>
          <p className="text-lg font-normal leading-8 md:text-[20px]">
            Tiny Library&nbsp;started&nbsp;as a simple idea: make&nbsp;it&nbsp;easier&nbsp;for curious
            readers to&nbsp;actually&nbsp;find&nbsp;books&nbsp;they’ll&nbsp;love, not just scroll&nbsp;endless
            lists. Every title here is chosen&nbsp;with&nbsp;care, not algorithms.
          </p>
          <Link
            href="/about/contact"
            className="mx-auto mt-4 border-2 border-black px-4 py-2 text-sm font-semibold uppercase shadow-md shadow-slate-50 transition-all duration-300 hover:bg-slate-900 hover:text-slate-50 md:mt-6"
          >
            contact us
          </Link>
        </div>
      </div>

      <div className="mb-0 grid grid-cols-1 gap-4 border-b border-[#DDDDDD] pb-6 md:grid-cols-2 lg:grid-cols-3 lg:border-0">
        <div className="flex flex-col gap-2 border-b border-[#DDDDDD] p-4 md:border-r md:border-[#666666] lg:border-b-0">
          <h3 className="flex items-center gap-2 text-2xl font-bold md:text-[28px]">
            <span>
              <GoStack />
            </span>
            Curated, not crowded
          </h3>
          <p className="text-lg font-medium md:text-[20px]">
            Tiny Library keeps the catalogue intentionally&nbsp;small so every book
            feels like a&nbsp;recommendation.
          </p>
        </div>
        <div className="flex flex-col gap-2 border-b border-[#DDDDDD] px-4 py-4 md:border-b-0 md:border-r md:border-[#666666] lg:border-b-0">
          <h3 className="mt-0 flex items-center gap-2 text-2xl font-bold md:text-[28px]">
            <span>
              <GoGlobe />
            </span>
            Easy to browse
          </h3>
          <p className="text-lg font-medium md:text-[20px]">
            Clear categories and simple descriptions make it quick to choose
            what you actually want to read&nbsp;next.
          </p>
        </div>
        <div className="flex flex-col gap-2 p-4 md:col-span-2 md:mx-auto md:max-w-xl lg:col-span-1 lg:mx-0 lg:max-w-none lg:border-r lg:border-[#666666]">
          <h3 className="flex items-center gap-2 text-2xl font-bold md:text-[28px]">
            <span>
              <CiFlag1 />
            </span>
            Readers first
          </h3>
          <p className="text-lg font-medium md:text-[20px]">
            Every&nbsp;part&nbsp;of Tiny Library is&nbsp;designed to&nbsp;help you&nbsp;spend&nbsp;less&nbsp;time
            searching and more&nbsp;time&nbsp;reading.
          </p>
        </div>
      </div>
      <div className="mt-4 flex w-full flex-col items-start justify-start gap-6 px-0 sm:px-4 md:mx-auto md:mt-0 md:max-w-2xl md:gap-8 lg:w-1/2">
        <h2 className="mb-0 text-[40px] font-bold md:mx-auto md:text-[56px]">
          Our ethos
        </h2>
        <div className="relative pb-8 after:absolute after:bottom-0 after:left-0 after:h-px after:w-40 after:bg-[#666666] sm:after:w-[220px] md:after:left-1/4">
          <p className="text-lg font-light leading-8 md:text-[24px]">
            At Tiny Library, we believe a good book shouldn&apos;t be hard to find.
            Our ethos is simple: create a small, carefully curated collection
            where every title earns its place on the shelf, and every reader can
            trust that whatever they pick up is worth their time.
          </p>
        </div>
        <div>
          <p className="mt-4 text-lg font-normal leading-8 md:mt-0 md:text-[24px]">
            Instead of overwhelming you with thousands of options, Tiny Library
            focuses on a modest collection that feels personal and approachable.
            We want readers to feel like they&apos;ve stepped into a cosy, well-loved
            library where someone has already done the hard work of sorting
            through the noise.
          </p>
        </div>
      </div>
    </>
  );
}
