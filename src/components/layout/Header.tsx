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

export default function Header({ brand }: { brand: React.ReactNode }) {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Gadget & Entertainment");

  const selectedCategory = categories.find(
    (category) => category.label === activeCategory,
  );

  return (
    <header id="top" className="sticky top-0 z-[100] w-full bg-white text-[#17253d]">
      <div className="mx-auto flex h-[86px] max-w-[1320px] items-center gap-4 px-6 lg:px-8">
        {brand}

        <form
          role="search"
          className="mx-auto flex h-[46px] w-full max-w-[520px] items-center rounded-[7px] border border-[#d4dae4] bg-white px-3.5"
        >
          <Search className="mr-2.5 size-[19px] shrink-0 text-[#64748b]" />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search for products, brands and more.."
            className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#17253d] outline-none placeholder:text-[#7d8796]"
          />
        </form>

        <nav className="flex shrink-0 items-center" aria-label="Account actions">
          <button
            type="button"
            className="grid size-[44px] cursor-pointer place-items-center text-[#17253d] transition-colors hover:text-[#ff5a1f]"
            aria-label="Wishlist"
          >
            <Heart className="size-[25px]" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            className="relative grid size-[44px] cursor-pointer place-items-center text-[#17253d] transition-colors hover:text-[#ff5a1f]"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="size-[27px]" strokeWidth={1.7} />
            <span className="absolute right-[3px] top-[3px] grid size-[18px] place-items-center rounded-full bg-[#ff5a1f] text-[11px] font-bold text-white ring-2 ring-white">
              1
            </span>
          </button>

          <button
            type="button"
            className="grid size-[44px] cursor-pointer place-items-center border-r border-[#e3e6eb] text-[#17253d] transition-colors hover:text-[#ff5a1f]"
            aria-label="Notifications"
          >
            <Bell className="size-[25px]" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            className="ml-3 flex h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#dde2ea] bg-[#fafbfc] px-3 text-[#17253d] shadow-[0_4px_14px_rgba(23,37,61,0.05)] transition-colors hover:border-[#ff5a1f] hover:bg-[#f6f7f9]"
          >
            <span className="grid size-[32px] place-items-center rounded-full bg-[#17253d] text-white">
              <UserRound className="size-[19px]" strokeWidth={1.8} />
            </span>
            <span className="text-[14px]">
              <span className="font-semibold hover:text-[#ff5a1f]">Login</span>
              <span className="mx-1 text-[#98a0aa]">or</span>
              <span className="hover:text-[#ff5a1f]">Registration</span>
            </span>
          </button>
        </nav>
      </div>

      <div className="bg-[#151d38]">
        <div className="relative mx-auto flex h-[52px] max-w-[1320px] items-center px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setCategoriesOpen((open) => !open)}
          aria-expanded={categoriesOpen}
          className="ml-auto flex h-[52px] items-center gap-3 rounded-t-[6px] bg-[#17253d] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#ff5a1f]"
        >
          <Menu className="size-[20px]" strokeWidth={2} />
          All Categories
        </button>

        <Link
          href="/products"
          className="flex h-[52px] items-center gap-2 px-4 text-[14px] font-medium text-white transition-colors hover:text-[#ff5a1f]"
        >
          <Package className="size-[20px]" strokeWidth={1.8} />
          <span>Shop</span>
        </Link>

        <Link
          href="/track-order"
          className="flex h-[52px] items-center gap-2 px-4 text-[14px] font-medium text-white transition-colors hover:text-[#ff5a1f]"
        >
          <Truck className="size-[20px]" strokeWidth={1.8} />
          <span>Track Order</span>
        </Link>

        <Link
          href="/offers"
          className="flex h-[52px] items-center gap-2 px-4 text-[14px] font-medium text-white transition-colors hover:text-[#ff5a1f]"
        >
          <Tag className="size-[20px]" strokeWidth={1.8} />
          <span>Offers</span>
        </Link>

        {categoriesOpen && (
          <div className="absolute right-6 top-[52px] z-50 w-[600px] rounded-b-[6px] bg-white shadow-[0_14px_30px_rgba(15,23,42,0.18)] lg:right-8 max-md:w-[calc(100vw-3rem)]">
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
