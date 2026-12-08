import ProductsCatalog from "@/components/products/ProductsCatalog";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <section
        aria-labelledby="products-page-title"
        className="mx-auto max-w-[1320px] px-6 py-10 sm:py-14 lg:px-8"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5a1f]">
          Shop UTShop
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h1
            id="products-page-title"
            className="text-[30px] font-bold tracking-tight text-[#17253d] sm:text-[36px]"
          >
            All Products
          </h1>
          <p className="text-sm text-[#64748b]">
            {products.length} products · Sample prices for display only
          </p>
        </div>

        <ProductsCatalog />
      </section>
    </main>
  );
}
