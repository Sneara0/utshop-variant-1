"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { categories as departments } from "@/data/categories";
import { products } from "@/data/products";

const maxPriceLimit =
  Math.ceil(Math.max(...products.map((product) => product.price)) / 100_000) *
  100_000;
const filterCategories = [
  "All products",
  ...new Set([
    ...departments.map((department) => department.label),
    ...products.map((product) => product.department),
  ]),
];
const brands = Array.from(new Set(products.map((product) => product.brand))).sort();

type Filters = {
  category: string;
  brands: string[];
  minPrice: number;
  maxPrice: number;
};

function createDefaultFilters(): Filters {
  return {
    category: "All products",
    brands: [],
    minPrice: 0,
    maxPrice: maxPriceLimit,
  };
}

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-US")}`;
}

export default function ProductsCatalog() {
  const [draftFilters, setDraftFilters] = useState<Filters>(createDefaultFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<Filters>(createDefaultFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [brandOpen, setBrandOpen] = useState(false);
  const [ratingOpen, setRatingOpen] = useState(false);

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      appliedFilters.category === "All products" ||
      product.department === appliedFilters.category;
    const matchesBrand =
      appliedFilters.brands.length === 0 ||
      appliedFilters.brands.includes(product.brand);
    const matchesPrice =
      product.price >= appliedFilters.minPrice &&
      product.price <= appliedFilters.maxPrice;

    return matchesCategory && matchesBrand && matchesPrice;
  });

  const toggleBrand = (brand: string) => {
    setDraftFilters((current) => ({
      ...current,
      brands: current.brands.includes(brand)
        ? current.brands.filter((selected) => selected !== brand)
        : [...current.brands, brand],
    }));
  };

  const selectCategory = (category: string) => {
    setDraftFilters((current) => ({ ...current, category }));
    setAppliedFilters((current) => ({ ...current, category }));
  };

  const resetFilters = () => {
    const defaults = createDefaultFilters();
    setDraftFilters(defaults);
    setAppliedFilters(defaults);
  };

  return (
    <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start">
      <aside
        aria-labelledby="product-filters-title"
        className="w-full shrink-0 rounded-2xl border border-[#e5e9ef] bg-white p-4 shadow-sm lg:sticky lg:top-[154px] lg:max-h-[calc(100vh-170px)] lg:w-[250px] lg:overflow-y-auto lg:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="hidden text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f] lg:block">
              Refine your search
            </p>
            <h2
              id="product-filters-title"
              className="text-base font-bold text-[#17253d] lg:mt-2 lg:text-lg"
            >
              Product filters
            </h2>
          </div>
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="product-filters-options"
            onClick={() => setFiltersOpen((open) => !open)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#e5e9ef] px-3 text-xs font-semibold text-[#17253d] lg:hidden"
          >
            {filtersOpen ? "Hide filters" : "Filters"}
            {filtersOpen ? (
              <Minus aria-hidden="true" className="size-4 text-[#ff5a1f]" />
            ) : (
              <Plus aria-hidden="true" className="size-4 text-[#ff5a1f]" />
            )}
          </button>
        </div>

        <div
          id="product-filters-options"
          className={`${filtersOpen ? "block" : "hidden"} mt-4 lg:block`}
        >
        <fieldset className="border-t border-[#e5e9ef] pt-3">
          <legend className="mb-2 text-sm font-bold text-[#17253d]">
            Category
          </legend>
          <div className="space-y-1">
            {filterCategories.map((category) => {
              const count =
                category === "All products"
                  ? products.length
                  : products.filter((product) => product.department === category)
                      .length;

              return (
                <label
                  key={category}
                  className={`flex min-h-8 cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-[12px] transition-colors ${
                    draftFilters.category === category
                      ? "bg-[#fff1ec] text-[#ff5a1f]"
                      : "text-[#475569] hover:bg-[#f7f8fa]"
                  }`}
                >
                  <input
                    type="radio"
                    name="product-category"
                    value={category}
                    checked={draftFilters.category === category}
                    onChange={() => selectCategory(category)}
                    className="size-3.5 accent-[#ff5a1f]"
                  />
                  <span className="min-w-0 flex-1">{category}</span>
                  <span className="font-semibold">{count}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <section className="mt-3 border-t border-[#e5e9ef] pt-3">
          <button
            type="button"
            aria-expanded={brandOpen}
            aria-controls="brand-filter-options"
            onClick={() => setBrandOpen((open) => !open)}
            className="flex w-full items-center justify-between text-sm font-bold text-[#17253d]"
          >
            Brand
            {brandOpen ? (
              <Minus className="size-4 text-[#ff5a1f]" />
            ) : (
              <Plus className="size-4 text-[#ff5a1f]" />
            )}
          </button>
          {brandOpen && (
            <div
              id="brand-filter-options"
              className="mt-2 max-h-40 space-y-1 overflow-y-auto"
            >
              {brands.map((brand) => {
                const count = products.filter(
                  (product) => product.brand === brand,
                ).length;

                return (
                  <label
                    key={brand}
                    className="flex min-h-8 cursor-pointer items-center gap-2 px-1 text-[12px] text-[#475569]"
                  >
                    <input
                      type="checkbox"
                      checked={draftFilters.brands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="size-3.5 accent-[#ff5a1f]"
                    />
                    <span className="flex-1">{brand}</span>
                    <span className="font-semibold">{count}</span>
                  </label>
                );
              })}
            </div>
          )}
        </section>

        <section className="mt-3 border-t border-[#e5e9ef] pt-3">
          <h3 className="text-sm font-bold text-[#17253d]">Price Range</h3>
          <div className="mt-2 flex items-center justify-between text-[10px] text-[#64748b]">
            <span>{formatPrice(draftFilters.minPrice)}</span>
            <span>{formatPrice(draftFilters.maxPrice)}</span>
          </div>
          <div className="relative mt-2 h-6">
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#e5e7eb]" />
            <div
              className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#ff5a1f]"
              style={{
                left: `${(draftFilters.minPrice / maxPriceLimit) * 100}%`,
                width: `${
                  ((draftFilters.maxPrice - draftFilters.minPrice) /
                    maxPriceLimit) *
                  100
                }%`,
              }}
            />
            <input
              type="range"
              min="0"
              max={maxPriceLimit}
              step="1000"
              value={draftFilters.minPrice}
              aria-label="Minimum price"
              onChange={(event) => {
                const minPrice = Number(event.target.value);
                setDraftFilters((current) => ({
                  ...current,
                  minPrice: Math.min(minPrice, current.maxPrice - 1000),
                }));
              }}
              className="price-range-thumb"
            />
            <input
              type="range"
              min="0"
              max={maxPriceLimit}
              step="1000"
              value={draftFilters.maxPrice}
              aria-label="Maximum price"
              onChange={(event) => {
                const maxPrice = Number(event.target.value);
                setDraftFilters((current) => ({
                  ...current,
                  maxPrice: Math.max(maxPrice, current.minPrice + 1000),
                }));
              }}
              className="price-range-thumb"
            />
          </div>
          <p className="mt-2 text-[10px] leading-4 text-[#64748b]">
            Uses the approximate BDT prices shown on the cards.
          </p>
        </section>

        <section className="mt-3 border-t border-[#e5e9ef] pt-3">
          <button
            type="button"
            aria-expanded={ratingOpen}
            aria-controls="rating-filter-info"
            onClick={() => setRatingOpen((open) => !open)}
            className="flex w-full items-center justify-between text-sm font-bold text-[#17253d]"
          >
            Rating
            {ratingOpen ? (
              <Minus className="size-4 text-[#ff5a1f]" />
            ) : (
              <Plus className="size-4 text-[#ff5a1f]" />
            )}
          </button>
          {ratingOpen && (
            <p
              id="rating-filter-info"
              className="mt-2 text-[11px] leading-4 text-[#64748b]"
            >
              Customer ratings are not available for these products yet.
            </p>
          )}
        </section>

        <div className="mt-4 flex items-center gap-3 border-t border-[#e5e9ef] pt-4">
          <button
            type="button"
            onClick={() =>
              setAppliedFilters({
                ...draftFilters,
                brands: [...draftFilters.brands],
              })
            }
            className="h-10 flex-1 rounded-lg bg-[#ff5a1f] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#e64a1b]"
          >
            Apply filters
          </button>
          <button
            type="button"
            onClick={resetFilters}
            className="px-1 text-xs font-semibold text-[#ff5a1f] hover:text-[#e64a1b]"
          >
            Reset
          </button>
        </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <p className="mb-4 text-sm text-[#64748b]" aria-live="polite">
          Showing {visibleProducts.length} of {products.length} products
        </p>
        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.name}
                product={product}
                compact
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d1d5db] bg-white px-6 py-12 text-center">
            <p className="font-semibold text-[#17253d]">
              No products match these filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 text-sm font-semibold text-[#ff5a1f] hover:text-[#e64a1b]"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
