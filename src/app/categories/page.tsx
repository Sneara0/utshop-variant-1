"use client";

import Link from "next/link";
import {
  PackageOpen,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import { categoryDirectoryItems } from "@/data/category-directory";

const itemsPerPage = 25;

function getPaginationPages(currentPage: number, totalPages: number) {
  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return categoryDirectoryItems;
    return categoryDirectoryItems.filter((item) =>
      item.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const pageItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );
  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <section
        aria-labelledby="categories-page-title"
        className="mx-auto max-w-[1320px] px-6 py-10 sm:py-14 lg:px-8"
      >
        <div className="overflow-hidden rounded-3xl border border-[#e5e9ef] bg-white shadow-[0_14px_45px_rgba(15,23,42,0.08)]">
          <div className="relative overflow-hidden bg-white px-6 py-8 sm:px-8 sm:py-10">
            <div className="relative flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff7a45]">
                  Shop by category
                </p>
                <h1
                  id="categories-page-title"
                  className="mt-2 text-3xl font-bold tracking-tight text-[#17253d] sm:text-[42px]"
                >
                  Explore all categories
                </h1>
                <p className="mt-3 max-w-[620px] text-sm leading-6 text-[#64748b] sm:text-base">
                  Find the right tech faster with 150 categories for work,
                  home, entertainment, and everyday needs.
                </p>
              </div>
            </div>
          </div>

          <div className="border-b border-[#e5e9ef] px-5 py-4 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <label className="relative w-full sm:w-[320px]">
                <span className="sr-only">Search categories</span>
                <Search
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => handleSearch(event.target.value)}
                  placeholder="Search categories"
                  className="h-11 w-full rounded-xl border border-[#dce1e8] bg-[#f8fafc] pl-10 pr-4 text-sm text-[#17253d] outline-none transition focus:border-[#ff5a1f] focus:bg-white focus:ring-4 focus:ring-[#ff5a1f]/10"
                />
              </label>
            </div>
          </div>

          <div className="p-5 sm:p-8">
            {pageItems.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
                {pageItems.map((item) => (
                  <Link
                    key={item}
                    href="/products"
                    className="group flex min-h-[150px] flex-col items-center justify-center rounded-2xl border border-[#e5e9ef] bg-white px-3 py-5 text-center transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#ff5a1f]/50 hover:shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
                  >
                    <span className="grid size-14 place-items-center rounded-2xl bg-[#f1f3f5] text-[#64748b] transition-colors group-hover:bg-[#fff1eb] group-hover:text-[#ff5a1f]">
                      <PackageOpen
                        aria-hidden="true"
                        className="size-7"
                        strokeWidth={1.7}
                      />
                    </span>
                    <span className="mt-4 min-h-10 text-[12px] font-semibold leading-5 text-[#17253d] transition-colors group-hover:text-[#ff5a1f] sm:text-[13px]">
                      {item}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <PackageOpen
                  aria-hidden="true"
                  className="mx-auto size-12 text-[#cbd5e1]"
                />
                <p className="mt-4 font-semibold text-[#17253d]">
                  No categories found
                </p>
                <button
                  type="button"
                  onClick={() => handleSearch("")}
                  className="mt-3 text-sm font-semibold text-[#ff5a1f]"
                >
                  Clear search
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Categories pagination"
                className="mt-8 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                  className="h-10 rounded-xl border border-[#e5e9ef] bg-white px-4 text-sm font-semibold text-[#17253d] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                {getPaginationPages(currentPage, totalPages).map(
                  (page, index) =>
                    typeof page === "number" ? (
                    <button
                      key={page}
                      type="button"
                      aria-label={`Go to page ${page}`}
                      aria-current={currentPage === page ? "page" : undefined}
                      onClick={() => setCurrentPage(page)}
                      className={`size-10 rounded-xl text-sm font-semibold transition-colors ${
                        currentPage === page
                          ? "bg-[#ff5a1f] text-white shadow-[0_8px_20px_rgba(255,90,31,0.25)]"
                          : "border border-[#e5e9ef] bg-white text-[#17253d] hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                      }`}
                    >
                      {page}
                    </button>
                    ) : (
                      <span
                        key={`ellipsis-${index}`}
                        aria-hidden="true"
                        className="grid size-10 place-items-center text-sm font-semibold text-[#94a3b8]"
                      >
                        ...
                      </span>
                    ),
                )}
                <button
                  type="button"
                  aria-label="Next page"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                  className="h-10 rounded-xl border border-[#e5e9ef] bg-white px-4 text-sm font-semibold text-[#17253d] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
