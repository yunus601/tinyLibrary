import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type BooksPaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function BooksPagination({
  currentPage,
  totalPages,
}: BooksPaginationProps) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <Pagination className="min-w-max">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={currentPage > 1 ? `/books?page=${currentPage - 1}` : "#"}
            />
          </PaginationItem>

          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            return (
              <PaginationItem key={page}>
                <PaginationLink
                  href={`/books?page=${page}`}
                  isActive={page === currentPage}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            );
          })}

          <PaginationItem>
            <PaginationNext
              href={
                currentPage < totalPages
                  ? `/books?page=${currentPage + 1}`
                  : "#"
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
