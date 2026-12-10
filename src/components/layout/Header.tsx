"use client";

import { useEffect, useRef, useState } from "react";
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
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("Gadget & Entertainment");
  const {
    cartCount,
    wishlistCount,
    notifications,
    clearNotification,
  } = useStore();

  const selectedCategory = categories.find(
    (category) => category.label === activeCategory,
  );

  useEffect(() => {
    if (!notificationsOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNotificationsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [notificationsOpen]);

  return (
    <header id="top" className="sticky top-0 z-[100] w-full bg-white text-[#17253d]">
      <div className="border-b border-[#e9edf3] bg-gradient-to-r from-[#fff8f3] via-white to-[#f8fafc]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2 md:h-[86px] md:flex-nowrap md:gap-4 md:px-6 md:py-0 lg:px-8">
          {brand}

          <form
            role="search"
            className="order-last mx-0 flex h-11 w-full basis-full items-center gap-2 rounded-full border border-[#e4e9f0] bg-white px-2.5 transition focus-within:border-[#ff5a1f]/60 focus-within:ring-4 focus-within:ring-[#ff5a1f]/10 md:order-none md:mx-auto md:h-[50px] md:w-full md:max-w-[560px] md:flex-1 md:basis-auto"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#fff1eb] text-[#ff5a1f]">
              <Search aria-hidden="true" className="size-[17px]" />
            </span>
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search products, brands and more"
              className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#17253d] outline-none placeholder:text-[#7d8796]"
            />
          </form>

          <nav className="ml-auto flex shrink-0 items-center gap-1 md:gap-2" aria-label="Account actions">
            <Link
              href="/wishlist"
              className="relative grid size-10 cursor-pointer place-items-center rounded-xl border border-transparent text-[#17253d] transition-colors hover:border-[#ff5a1f]/15 hover:bg-[#fff1eb] hover:text-[#ff5a1f] md:size-11"
              aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`}
            >
              <Heart className="size-[22px]" strokeWidth={1.8} />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-[#ff5a1f] px-1 text-[10px] font-bold leading-[18px] text-white ring-2 ring-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative grid size-10 cursor-pointer place-items-center rounded-xl border border-transparent text-[#17253d] transition-colors hover:border-[#ff5a1f]/15 hover:bg-[#fff1eb] hover:text-[#ff5a1f] md:size-11"
              aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ""}`}
            >
              <ShoppingCart className="size-[23px]" strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-[#ff5a1f] px-1 text-[10px] font-bold leading-[18px] text-white ring-2 ring-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <div
              ref={notificationRef}
              onMouseEnter={() => setNotificationsOpen(true)}
              className="relative hidden lg:block z-[150]"
            >
              <button
                type="button"
                onClick={() => setNotificationsOpen((open) => !open)}
                className="relative grid size-11 cursor-pointer place-items-center rounded-xl border border-transparent text-[#17253d] transition-colors hover:border-[#ff5a1f]/15 hover:bg-[#fff1eb] hover:text-[#ff5a1f]"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
              >
                <Bell className="size-[22px]" strokeWidth={1.8} />
                {notifications.length > 0 && (
                  <span className="absolute right-1 top-1 size-2 rounded-full bg-[#ff5a1f] ring-2 ring-white" />
                )}
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 top-[52px] z-[200] w-[360px] overflow-hidden rounded-lg border border-[#e5e9ef] bg-white shadow-[0_18px_55px_rgba(15,23,42,0.22)]">
                  <div className="flex items-center justify-between border-b border-[#e5e9ef] px-5 py-4">
                    <p className="text-base font-bold text-[#17253d]">
                      Notifications
                    </p>
                    <button
                      type="button"
                      onClick={clearNotification}
                      className="text-xs font-semibold text-[#ff5a1f] transition-colors hover:text-[#e64a1b]"
                    >
                      Mark all as read
                    </button>
                  </div>
                  {notifications.length > 0 ? (
                    <div className="max-h-[280px] space-y-2 overflow-y-auto px-5 py-5">
                      {notifications.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-start gap-3 rounded-xl border border-[#dcfce7] bg-[#f0fdf4] p-3"
                        >
                          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#16a34a] text-white">
                            <Bell aria-hidden="true" className="size-3.5" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[#17253d]">
                              {item.message}
                            </p>
                            <p className="mt-1 text-[11px] text-[#64748b]">
                              Updated just now
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-5 py-8 text-center">
                      <Bell
                        aria-hidden="true"
                        className="mx-auto size-12 text-[#cbd5e1]"
                        strokeWidth={1.5}
                      />
                      <p className="mt-3 text-sm text-[#64748b]">
                        No notifications
                      </p>
                    </div>
                  )}
                  <Link
                    href="/notifications"
                    onClick={() => setNotificationsOpen(false)}
                    className="flex items-center justify-center border-t border-[#e5e9ef] px-5 py-4 text-sm font-semibold text-[#ff5a1f] transition-colors hover:bg-[#fff8f5]"
                  >
                    See All Notifications
                    <ChevronRight aria-hidden="true" className="ml-1 size-4" />
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/login"
              aria-label="Login or registration"
              className="ml-1 flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#17253d] p-1 text-white transition-colors hover:bg-[#ff5a1f] lg:h-11 lg:w-auto lg:justify-start lg:gap-2 lg:px-4"
            >
              <span className="grid size-[30px] place-items-center rounded-full bg-white/15 text-white">
                <UserRound className="size-[18px]" strokeWidth={1.8} />
              </span>
              <span className="hidden text-[13px] lg:block">
                <span className="font-semibold">Login</span>
                <span className="mx-1 text-white/60">or</span>
                <span>Registration</span>
              </span>
            </Link>
          </nav>
        </div>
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
