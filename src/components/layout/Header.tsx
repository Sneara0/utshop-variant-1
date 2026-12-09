"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronRight,
  Heart,
  Menu,
  ShoppingCart,
  UserRound,
  Package,
  Search,
  Tag,
  Truck,
} from "lucide-react";
import { categories } from "@/data/categories";
import { useStore } from "@/components/store/StoreProvider";

export default function Header({ brand }: { brand: React.ReactNode }) {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Gadget & Entertainment");
  const { cartCount, wishlistCount } = useStore();

  const selectedCategory = categories.find(
    (category) => category.label === activeCategory,
  );

  return (
    <header id="top" className="sticky top-0 z-[100] w-full bg-white text-[#17253d]">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2 md:h-[86px] md:flex-nowrap md:gap-4 md:px-6 md:py-0 lg:px-8">
        {brand}

        <form
          role="search"
          className="order-last mx-0 flex h-10 w-full basis-full items-center rounded-[7px] border border-[#d4dae4] bg-white px-3.5 md:order-none md:mx-auto md:h-[46px] md:w-full md:max-w-[520px] md:flex-1 md:basis-auto"
        >
          <Search className="mr-2.5 size-[19px] shrink-0 text-[#64748b]" />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search for products, brands and more.."
            className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#17253d] outline-none placeholder:text-[#7d8796]"
          />
        </form>

        <nav className="ml-auto flex shrink-0 items-center" aria-label="Account actions">
          <Link
            href="/wishlist"
            className="relative grid size-10 cursor-pointer place-items-center text-[#17253d] transition-colors hover:text-[#ff5a1f] md:size-[44px]"
            aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`}
          >
            <Heart className="size-[25px]" strokeWidth={1.7} />
            {wishlistCount > 0 && (
              <span className="absolute right-[3px] top-[3px] grid min-w-[18px] place-items-center rounded-full bg-[#ff5a1f] px-1 text-[10px] font-bold leading-[18px] text-white ring-2 ring-white">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            className="relative grid size-10 cursor-pointer place-items-center text-[#17253d] transition-colors hover:text-[#ff5a1f] md:size-[44px]"
            aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ""}`}
          >
            <ShoppingCart className="size-[27px]" strokeWidth={1.7} />
            {cartCount > 0 && (
              <span className="absolute right-[3px] top-[3px] grid min-w-[18px] place-items-center rounded-full bg-[#ff5a1f] px-1 text-[10px] font-bold leading-[18px] text-white ring-2 ring-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="hidden size-[44px] cursor-pointer place-items-center border-r border-[#e3e6eb] text-[#17253d] transition-colors hover:text-[#ff5a1f] lg:grid"
            aria-label="Notifications"
          >
            <Bell className="size-[25px]" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            aria-label="Login or registration"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#dde2ea] bg-[#fafbfc] p-1 text-[#17253d] shadow-[0_4px_14px_rgba(23,37,61,0.05)] transition-colors hover:border-[#ff5a1f] hover:bg-[#f6f7f9] lg:ml-3 lg:h-[46px] lg:w-auto lg:justify-start lg:gap-2 lg:rounded-full lg:px-3"
          >
            <span className="grid size-[32px] place-items-center rounded-full bg-[#17253d] text-white">
              <UserRound className="size-[19px]" strokeWidth={1.8} />
            </span>
            <span className="hidden text-[14px] lg:block">
              <span className="font-semibold hover:text-[#ff5a1f]">Login</span>
              <span className="mx-1 text-[#98a0aa]">or</span>
              <span className="hover:text-[#ff5a1f]">Registration</span>
            </span>
          </button>
        </nav>
      </div>

      <div className="bg-[#151d38]">
        <div
          className="relative mx-auto max-w-[1320px]"
          onMouseLeave={() => {
            if (window.matchMedia("(hover: hover)").matches) {
              setCategoriesOpen(false);
            }
          }}
        >
          <div className="scrollbar-hidden flex h-12 items-center gap-0 overflow-x-auto px-3 md:h-[52px] md:overflow-visible md:px-6 lg:px-8">
            <button
              type="button"
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover)").matches) {
                  setCategoriesOpen(true);
                }
              }}
              onClick={(event) => {
                if (
                  event.detail > 0 &&
                  window.matchMedia("(hover: hover)").matches
                ) {
                  setCategoriesOpen(true);
                } else {
                  setCategoriesOpen((open) => !open);
                }
              }}
              aria-expanded={categoriesOpen}
              className="flex h-12 shrink-0 items-center gap-1 rounded-t-[6px] bg-[#17253d] px-2 text-[11px] font-bold whitespace-nowrap text-white transition-colors hover:bg-[#ff5a1f] md:ml-auto md:h-[52px] md:gap-3 md:px-5 md:text-[14px]"
            >
              <Menu className="size-4 md:size-[20px]" strokeWidth={2} />
              All Categories
            </button>

            <Link
              href="/products"
              className="flex h-12 shrink-0 items-center gap-0 px-2 text-[11px] font-medium whitespace-nowrap text-white transition-colors hover:text-[#ff5a1f] md:h-[52px] md:gap-2 md:px-4 md:text-[14px]"
            >
              <Package className="hidden size-[20px] md:block" strokeWidth={1.8} />
              <span>Shop</span>
            </Link>

            <Link
              href="/track-order"
              className="flex h-12 shrink-0 items-center gap-0 px-2 text-[11px] font-medium whitespace-nowrap text-white transition-colors hover:text-[#ff5a1f] md:h-[52px] md:gap-2 md:px-4 md:text-[14px]"
            >
              <Truck className="hidden size-[20px] md:block" strokeWidth={1.8} />
              <span>Track Order</span>
            </Link>

            <Link
              href="/offers"
              className="flex h-12 shrink-0 items-center gap-0 px-2 text-[11px] font-medium whitespace-nowrap text-white transition-colors hover:text-[#ff5a1f] md:h-[52px] md:gap-2 md:px-4 md:text-[14px]"
            >
              <Tag className="hidden size-[20px] md:block" strokeWidth={1.8} />
              <span>Offers</span>
            </Link>
          </div>

        {categoriesOpen && (
          <div className="absolute left-3 right-3 top-12 z-50 w-auto rounded-b-[6px] bg-white shadow-[0_14px_30px_rgba(15,23,42,0.18)] md:left-auto md:right-6 md:top-[52px] md:w-[600px] lg:right-8">
            <div className="relative flex w-[300px] max-md:w-full max-md:flex">
              <div className="w-[300px] max-md:w-1/2">
                <div className="max-h-[min(70vh,420px)] overflow-y-auto">
                  {categories.map(({ label, icon: Icon }) => {
                    const isActive = activeCategory === label;

                    return (
                      <button
                        key={label}
                        type="button"
                        onMouseEnter={() => setActiveCategory(label)}
                        onFocus={() => setActiveCategory(label)}
                        onClick={() => setActiveCategory(label)}
                        aria-expanded={isActive}
                        className={`flex min-h-[40px] w-full items-center gap-3 px-3 text-left text-[14px] font-semibold transition-colors ${
                          isActive
                            ? "bg-[#eef2f6] text-[#17253d]"
                            : "text-[#17253d] hover:bg-[#f6f7f9]"
                        }`}
                      >
                        <Icon className="size-[16px] shrink-0" strokeWidth={1.8} />
                        <span className="flex-1">{label}</span>
                        <ChevronRight className="size-[16px] shrink-0" strokeWidth={1.8} />
                      </button>
                    );
                  })}
                </div>
                <Link
                  href="/categories"
                  className="flex h-[46px] w-full items-center justify-center gap-1 text-[14px] font-medium text-[#ff5a1f] hover:bg-[#f6f7f9]"
                >
                  See All Categories
                  <ChevronRight className="size-[16px]" strokeWidth={1.8} />
                </Link>
              </div>

              {selectedCategory && (
                <div
                  aria-label={`${selectedCategory.label} subcategories`}
                  className="absolute inset-y-0 left-full z-10 w-[300px] overflow-y-auto rounded-r-[6px] border-l border-[#eef0f3] bg-white py-1 shadow-[0_14px_30px_rgba(15,23,42,0.18)] max-md:static max-md:inset-auto max-md:w-1/2 max-md:flex-1 max-md:rounded-l-none"
                >
                  {selectedCategory.subcategories.map((subcategory) => (
                    <button
                      key={subcategory}
                      type="button"
                      className="flex min-h-[40px] w-full items-center px-4 py-2 text-left text-[14px] text-[#17253d] transition-colors hover:bg-[#f6f7f9] hover:text-[#ff5a1f]"
                    >
                      {subcategory}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        </div>
      </div>
    </header>
  );
}
