"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import type { Product } from "@/data/products";

type Offer = {
  product: Product;
  discountPercent: number;
};

function getOfferPrice({ product, discountPercent }: Offer) {
  return Math.round(product.price * (1 - discountPercent / 100));
}

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-US")}`;
}

export default function OffersCatalog({ offers }: { offers: Offer[] }) {
  const categories = [...new Set(offers.map(({ product }) => product.department))].sort();
  const brands = [...new Set(offers.map(({ product }) => product.brand))].sort();
  const maxOfferPrice = Math.max(...offers.map(getOfferPrice));
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(maxOfferPrice);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const visibleOffers = offers.filter(({ product, discountPercent }) => {
    const offerPrice = getOfferPrice({ product, discountPercent });
    return (
      (selectedCategories.length === 0 ||
        selectedCategories.includes(product.department)) &&
      (selectedBrands.length === 0 || selectedBrands.includes(product.brand)) &&
      offerPrice >= minPrice &&
      offerPrice <= maxPrice
    );
  });

  function toggleSelection(
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void,
  ) {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  }

  function resetFilters() {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice(0);
    setMaxPrice(maxOfferPrice);
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <aside
        aria-labelledby="offer-filters-title"
        className="w-full shrink-0 rounded-2xl border border-[#e5e9ef] bg-white p-4 lg:sticky lg:top-[154px] lg:w-[250px] lg:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="hidden text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f] lg:block">
              Refine your search
            </p>
            <h2
              id="offer-filters-title"
              className="text-base font-bold text-[#17253d] lg:mt-2 lg:text-lg"
            >
              Filters
            </h2>
          </div>
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="offer-filter-options"
            onClick={() => setFiltersOpen((open) => !open)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#e5e9ef] px-3 text-xs font-semibold text-[#17253d] lg:hidden"
          >
            {filtersOpen ? "Hide filters" : "Show filters"}
            {filtersOpen ? (
              <Minus aria-hidden="true" className="size-4 text-[#ff5a1f]" />
            ) : (
              <Plus aria-hidden="true" className="size-4 text-[#ff5a1f]" />
            )}
          </button>
        </div>

        <div
          id="offer-filter-options"
          className={`${filtersOpen ? "block" : "hidden"} mt-4 space-y-4 lg:block`}
        >
          <fieldset className="border-t border-[#e5e9ef] pt-3">
            <legend className="mb-2 text-sm font-bold text-[#17253d]">
              Category
            </legend>
            <div className="space-y-1">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex min-h-8 cursor-pointer items-center gap-2 px-1 text-[12px] text-[#475569]"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() =>
                      toggleSelection(
                        category,
                        selectedCategories,
                        setSelectedCategories,
                      )
                    }
                    className="size-3.5 accent-[#ff5a1f]"
                  />
                  <span className="flex-1">{category}</span>
                  <span className="font-semibold">
                    {offers.filter(({ product }) => product.department === category).length}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="border-t border-[#e5e9ef] pt-3">
            <legend className="mb-2 text-sm font-bold text-[#17253d]">
              Brand
            </legend>
            <div className="space-y-1">
              {brands.map((brand) => (
                <label
                  key={brand}
                  className="flex min-h-8 cursor-pointer items-center gap-2 px-1 text-[12px] text-[#475569]"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() =>
                      toggleSelection(brand, selectedBrands, setSelectedBrands)
                    }
                    className="size-3.5 accent-[#ff5a1f]"
                  />
                  <span className="flex-1">{brand}</span>
                  <span className="font-semibold">
                    {offers.filter(({ product }) => product.brand === brand).length}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="border-t border-[#e5e9ef] pt-3">
            <legend className="text-sm font-bold text-[#17253d]">
              Offer price
            </legend>
            <div className="mt-2 flex items-center gap-2">
              <label className="min-w-0 flex-1 text-[10px] text-[#64748b]">
                Min
                <input
                  type="number"
                  min="0"
                  max={maxPrice}
                  step="100"
                  value={minPrice}
                  onChange={(event) =>
                    setMinPrice(
                      Math.min(Number(event.target.value) || 0, maxPrice),
                    )
                  }
                  className="mt-1 h-9 w-full rounded-lg border border-[#e5e9ef] px-2 text-xs text-[#17253d] outline-none focus:border-[#ff5a1f]"
                />
              </label>
              <label className="min-w-0 flex-1 text-[10px] text-[#64748b]">
                Max
                <input
                  type="number"
                  min={minPrice}
                  max={maxOfferPrice}
                  step="100"
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(
                      Math.max(
                        minPrice,
                        Math.min(Number(event.target.value) || 0, maxOfferPrice),
                      ),
                    )
                  }
                  className="mt-1 h-9 w-full rounded-lg border border-[#e5e9ef] px-2 text-xs text-[#17253d] outline-none focus:border-[#ff5a1f]"
                />
              </label>
            </div>
            <p className="mt-2 text-[10px] text-[#64748b]">
              {formatPrice(minPrice)} – {formatPrice(maxPrice)}
            </p>
          </fieldset>

          <button
            type="button"
            onClick={resetFilters}
            className="w-full rounded-lg border border-[#ff5a1f]/30 py-2 text-xs font-semibold text-[#ff5a1f] transition-colors hover:bg-[#fff1ec]"
          >
            Clear filters
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <p className="mb-4 text-sm text-[#64748b]" aria-live="polite">
          Showing {visibleOffers.length} of {offers.length} offers
        </p>
        {visibleOffers.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
            {visibleOffers.map(({ product, discountPercent }) => (
              <ProductCard
                key={product.name}
                product={product}
                compact
                demoDiscountPercent={discountPercent}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d1d5db] bg-white px-6 py-12 text-center">
            <p className="font-semibold text-[#17253d]">
              No offers match these filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 text-sm font-semibold text-[#ff5a1f] hover:text-[#e64a1b]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
