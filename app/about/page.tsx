import Image from "next/image";
import Link from "next/link";
import { CiFlag1 } from "react-icons/ci";
import { GoGlobe, GoStack } from "react-icons/go";

export default function AboutPage() {
  return (
    <>
      <div className="flex flex-col md:flex-row mb-6 md:gap-16 gap-8 justify-between items-center">
        <Image
          src="/hero-image-square.png"
          width={600}
          height={600}
          alt="hero image"
          className="shadow-md object-cover mb-2"
        />
        <div className="flex flex-col items-start md:w-[1500px] border-b border-[#DDDDDD] pb-10 w-full md:border-0">
          <p className="text-[14px] md:text-[16px] font-normal uppercase tracking-wider mt-0">
            About&nbsp;Tiny Library
          </p>
          <h2 className="font-bold my-2 md:my-0 text-[40px] md:text-[56px] leading-12 md:leading-normal">
            Small shelf, big impact
          </h2>
          <p className="text-[20px] font-normal">
            Tiny Library&nbsp;started&nbsp;as a simple idea: make&nbsp;it&nbsp;easier&nbsp;for curious
            readers to&nbsp;actually&nbsp;find&nbsp;books&nbsp;they’ll&nbsp;love, not just scroll&nbsp;endless
            lists. Every title here is chosen&nbsp;with&nbsp;care, not algorithms.
          </p>
          <Link
            href="/about/contact"
            className="mt-4 shadow-md shadow-slate-50 md:mt-6 mx-auto px-4 py-2 uppercase font-semibold text-medium border-2 border-black hover:bg-slate-900 hover:text-slate-50 transition-all duration-300"
          >
            contact us
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 mb-0 md:grid-cols-3 gap-4 border-b border-[#DDDDDD] md:border-0 pb-6">
        <div className="flex flex-col gap-2 md:border-r md:border-[#666666] p-4">
          <h3 className="font-bold text-[28px] flex items-center gap-2">
            <span>
              <GoStack />
            </span>
            Curated, not crowded
          </h3>
          <p className="font-medium text-[20px]">
            Tiny Library keeps the catalogue intentionally&nbsp;small so every book
            feels like a&nbsp;recommendation.
          </p>
        </div>
        <div className="flex flex-col gap-2 md:border-r md:border-[#666666] md:p-4 py-0 px-4">
          <h3 className="font-bold text-[28px] flex items-center gap-2 mt-0">
            <span>
              <GoGlobe />
            </span>
            Easy to browse
          </h3>
          <p className="font-medium text-[20px]">
            Clear categories and simple descriptions make it quick to choose
            what you actually want to read&nbsp;next.
          </p>
        </div>
        <div className="flex flex-col gap-2 md:border-r md:border-[#666666] p-4">
          <h3 className="font-bold text-[28px] flex items-center gap-2">
            <span>
              <CiFlag1 />
            </span>
            Readers first
          </h3>
          <p className="font-medium text-[20px]">
            Every&nbsp;part&nbsp;of Tiny Library is&nbsp;designed to&nbsp;help you&nbsp;spend&nbsp;less&nbsp;time
            searching and more&nbsp;time&nbsp;reading.
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-start items-start md:justify-between gap-2 mt-4 md:mt-0 md:gap-8 md:mx-auto px-[30px] md:w-1/2 w-full">
        <h2 className="font-bold text-[40px] md:text[56px] md:mx-auto mb-0">
          Our ethos
        </h2>
        <div className="relative pb-8 after:absolute after:bottom-0 after:left-1/8 md:after:left-1/4 after:h-[1px] after:w-[220px] after:bg-[#666666]">
          <p className="font-light text-[20px] md:text-[24px]">
            At Tiny Library, we believe a good book shouldn&apos;t be hard to find.
            Our ethos is simple: create a small, carefully curated collection
            where every title earns its place on the shelf, and every reader can
            trust that whatever they pick up is worth their time.
          </p>
        </div>
        <div>
          <p className="font-normal text-[20px] md:text-[24px] mt-4 md:mt-0">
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
