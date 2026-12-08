import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

const offerPicks = products.filter(
  (product) => product.inStock && product.price <= 10_000,
);

export default function OffersPage() {
  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto max-w-[1320px] px-6 py-8 sm:py-10 lg:px-8">
        <section
          id="featured-offers"
          aria-labelledby="featured-offers-title"
          className="pb-8 sm:pb-10"
        >
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5a1f]">
                Curated for you
              </p>
              <h2
                id="featured-offers-title"
                className="mt-2 text-[28px] font-bold tracking-tight text-[#17253d] sm:text-[34px]"
              >
                Featured offer picks
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#64748b]">
                In-stock products with sample prices up to ৳10,000.
              </p>
            </div>
            <p className="text-xs font-medium text-[#64748b]">
              Sample prices · No live discounts
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {offerPicks.map((product) => (
              <ProductCard
                key={product.name}
                product={product}
                compact
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
