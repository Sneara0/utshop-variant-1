import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

const newArrivalProducts = products.filter((product) =>
  product.image.startsWith("/new%20arrivals/"),
);

export default function NewArrivals() {
  return (
    <section
      aria-labelledby="new-arrivals-title"
      className="w-full border-t border-[#e8ebf0] bg-[#f7f8fa] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="new-arrivals-title"
            className="text-[30px] font-bold tracking-tight text-[#17253d] sm:text-[36px]"
          >
            New Arrivals
          </h2>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#ff5a1f] transition-colors hover:text-[#e64a1b]"
          >
            View All
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {newArrivalProducts.map((product) => (
            <ProductCard
              key={product.name}
              product={product}
              autoRotateImages
            />
          ))}
        </div>
      </div>
    </section>
  );
}
