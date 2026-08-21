"use client";

import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Sort() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  function handleSort(value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="w-full sm:w-48">
      <select
        defaultValue="Sort By"
        onChange={(e) => handleSort(e.target.value)}
        className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm transition-colors outline-none cursor-pointer focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
        aria-label="Sort books"
      >
        <option defaultValue="" disabled>
          Sort By
        </option>
        <option value="likes">Likes</option>
        <option value="category">Category</option>
        <option value="ascending">A-Z</option>
        <option value="descending">Z-A</option>
      </select>
    </div>
  );
}
