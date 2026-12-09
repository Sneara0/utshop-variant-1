"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  getProductBySlug,
  type Product,
} from "@/data/products";

const storageKey = "utshop-store-v1";

type CartLine = {
  slug: string;
  quantity: number;
};

type CartItem = CartLine & {
  product: Product;
};

type StoreContextValue = {
  cartItems: CartItem[];
  wishlistItems: Product[];
  cartCount: number;
  wishlistCount: number;
  isReady: boolean;
  addToCart: (slug: string, quantity?: number) => void;
  setCartQuantity: (slug: string, quantity: number) => void;
  removeFromCart: (slug: string) => void;
  toggleWishlist: (slug: string) => void;
  removeFromWishlist: (slug: string) => void;
};

type StoredData = {
  cart: CartLine[];
  wishlist: string[];
};

type StoreSnapshot = StoredData & {
  isReady: boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const serverSnapshot: StoreSnapshot = {
  cart: [],
  wishlist: [],
  isReady: false,
};
let currentSnapshot = serverSnapshot;
let initialized = false;
const listeners = new Set<() => void>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseStoredData(raw: string | null): StoredData {
  if (!raw) return { cart: [], wishlist: [] };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    console.error("Saved UTShop cart data is invalid JSON.", error);
    return { cart: [], wishlist: [] };
  }

  if (!isRecord(parsed)) {
    console.error("Saved UTShop cart data has an invalid format.");
    return { cart: [], wishlist: [] };
  }

  const cartBySlug = new Map<string, number>();
  if (Array.isArray(parsed.cart)) {
    for (const item of parsed.cart) {
      if (!isRecord(item)) continue;
      const { slug, quantity } = item;
      if (
        typeof slug !== "string" ||
        !getProductBySlug(slug) ||
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        continue;
      }

      cartBySlug.set(slug, Math.min(99, (cartBySlug.get(slug) ?? 0) + quantity));
    }
  }

  const wishlist = Array.isArray(parsed.wishlist)
    ? [...new Set(parsed.wishlist)].filter(
        (slug): slug is string =>
          typeof slug === "string" && Boolean(getProductBySlug(slug)),
      )
    : [];

  return {
    cart: [...cartBySlug].map(([slug, quantity]) => ({ slug, quantity })),
    wishlist,
  };
}

function initializeStore() {
  if (initialized || typeof window === "undefined") return;
  currentSnapshot = { ...parseStoredData(window.localStorage.getItem(storageKey)), isReady: true };
  initialized = true;
}

function getClientSnapshot() {
  initializeStore();
  return currentSnapshot;
}

function getServerSnapshot() {
  return serverSnapshot;
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function updateStore(update: (current: StoredData) => StoredData) {
  initializeStore();
  const next = update({
    cart: currentSnapshot.cart,
    wishlist: currentSnapshot.wishlist,
  });
  window.localStorage.setItem(storageKey, JSON.stringify(next));
  currentSnapshot = { ...next, isReady: true };
  notifyListeners();
}

function handleStorage(event: StorageEvent) {
  if (event.key !== storageKey) return;
  currentSnapshot = {
    ...parseStoredData(event.newValue),
    isReady: true,
  };
  initialized = true;
  notifyListeners();
}

function subscribe(listener: () => void) {
  const wasInitialized = initialized;
  listeners.add(listener);
  initializeStore();
  if (!wasInitialized) listener();
  if (listeners.size === 1) {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function addToCart(slug: string, quantity = 1) {
  const product = getProductBySlug(slug);
  if (!product || !product.inStock) {
    throw new Error(`Product "${slug}" cannot be added to the cart.`);
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    throw new RangeError("Cart quantity must be between 1 and 99.");
  }

  updateStore((current) => {
    const existing = current.cart.find((item) => item.slug === slug);
    if (existing) {
      return {
        ...current,
        cart: current.cart.map((item) =>
          item.slug === slug
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item,
        ),
      };
    }
    return { ...current, cart: [...current.cart, { slug, quantity }] };
  });
}

function setCartQuantity(slug: string, quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    throw new RangeError("Cart quantity must be between 1 and 99.");
  }
  updateStore((current) => ({
    ...current,
    cart: current.cart.map((item) =>
      item.slug === slug ? { ...item, quantity } : item,
    ),
  }));
}

function removeFromCart(slug: string) {
  updateStore((current) => ({
    ...current,
    cart: current.cart.filter((item) => item.slug !== slug),
  }));
}

function toggleWishlist(slug: string) {
  if (!getProductBySlug(slug)) {
    throw new Error(`Unknown product "${slug}" cannot be wishlisted.`);
  }
  updateStore((current) => ({
    ...current,
    wishlist: current.wishlist.includes(slug)
      ? current.wishlist.filter((item) => item !== slug)
      : [...current.wishlist, slug],
  }));
}

function removeFromWishlist(slug: string) {
  updateStore((current) => ({
    ...current,
    wishlist: current.wishlist.filter((item) => item !== slug),
  }));
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const value = useMemo<StoreContextValue>(() => {
    const cartItems = snapshot.cart.flatMap((item) => {
      const product = getProductBySlug(item.slug);
      return product ? [{ ...item, product }] : [];
    });
    const wishlistItems = snapshot.wishlist.flatMap((slug) => {
      const product = getProductBySlug(slug);
      return product ? [product] : [];
    });

    return {
      cartItems,
      wishlistItems,
      cartCount: cartItems.reduce((total, item) => total + item.quantity, 0),
      wishlistCount: wishlistItems.length,
      isReady: snapshot.isReady,
      addToCart,
      setCartQuantity,
      removeFromCart,
      toggleWishlist,
      removeFromWishlist,
    };
  }, [snapshot]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider.");
  }
  return context;
}
