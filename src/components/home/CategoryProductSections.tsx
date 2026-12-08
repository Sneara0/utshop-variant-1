import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const featuredDepartments = new Set([
  "Office Equipment",
  "Gadget & Entertainment",
  "PC Component",
  "Smart Home & Office Solution",
]);

const homeCategories = categories.filter((category) =>
  featuredDepartments.has(category.label),
);

export default function CategoryProductSections() {
  return (
    <section
      aria-labelledby="category-products-title"
      className="w-full border-t border-[#e8ebf0] bg-[#f7f8fa] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5a1f]">
              Find your fit
            </p>
            <h2
              id="category-products-title"
              className="mt-2 text-[30px] font-bold tracking-tight text-[#17253d] sm:text-[36px]"
            >
              Explore Products by Category
            </h2>
            <p className="mt-2 max-w-[560px] text-[14px] leading-6 text-[#64748b]">
              Browse selected products for work, home, and everyday tech.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#ff5a1f] transition-colors hover:text-[#e64a1b]"
          >
            View all products
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="space-y-5">
          {homeCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            const categoryProducts = products.filter(
              (product) => product.department === category.label,
            );
            const twoProductGridWidth =
              category.label === "PC Component"
                ? "max-w-[480px]"
                : "max-w-[560px]";
            const productGridClass =
              categoryProducts.length <= 2
                ? `mx-auto grid ${twoProductGridWidth} grid-cols-2 gap-3 sm:gap-4 lg:mx-0`
                : "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5";

            return (
              <section
                key={category.label}
                aria-labelledby={`home-category-title-${index}`}
                className="rounded-2xl border border-[#e5e9ef] bg-white p-4 shadow-sm sm:p-6"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff1eb] text-[#ff5a1f]">
                      <CategoryIcon
                        aria-hidden="true"
                        className="size-5"
                        strokeWidth={1.8}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#94a3b8]">
                        Shop by department
                      </p>
                      <h3
                        id={`home-category-title-${index}`}
                        className="mt-1 text-[18px] font-bold leading-6 text-[#17253d] sm:text-[20px]"
                      >
                        {category.label}
                      </h3>
                    </div>
                  </div>
                  <Link
                    href="/products"
                    className="group inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[#ff5a1f] transition-colors hover:text-[#e64a1b] sm:text-[13px]"
                  >
                    View all
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div className={productGridClass}>
                  {categoryProducts.map((product) => (
                    <ProductCard
                      key={product.name}
                      product={product}
                      compact
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
