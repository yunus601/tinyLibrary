"use client";
import React from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { FaSearch } from "react-icons/fa";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export default function SearchBar() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("query", query.trim());
      params.set("page", "1"); // Reset to page 1 when a new search is performed
    } else {
      params.delete("query");
    }

    replace(`${pathname}?${params.toString()}`);
  }, 200);
  return (
    <div className="w-full sm:w-72">
      <InputGroup className="h-10 border border-gray-300 focus-within:border-orange-400 focus-within:ring-1 focus-within:ring-orange-400">
        <InputGroupInput
          placeholder="Search..."
          onChange={(e) => handleSearch(e.target.value)}
          defaultValue={searchParams.get("query")?.toString()}
        />
        <InputGroupAddon align="inline-end">
          <FaSearch className="text-gray-400" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
