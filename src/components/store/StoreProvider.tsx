"use client";

import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  getProductVariantSelections,
  getProductBySlug,
  type ProductVariantSelections,
  type Product,
} from "@/data/products";
import { CircleCheck } from "lucide-react";

const storageKey = "utshop-store-v1";

type CartLine = {
  slug: string;
  quantity: number;
  variants: ProductVariantSelections;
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
  notification: { id: number; message: string } | null;
  notifications: { id: number; message: string }[];
  clearNotification: () => void;
  addToCart: (
    slug: string,
    quantity?: number,
    variants?: ProductVariantSelections,
  ) => void;
  setCartQuantity: (
    slug: string,
    quantity: number,
    variants?: ProductVariantSelections,
  ) => void;
  removeFromCart: (slug: string, variants?: ProductVariantSelections) => void;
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

  const cartByLine = new Map<string, CartLine>();
  if (Array.isArray(parsed.cart)) {
    for (const item of parsed.cart) {
      if (!isRecord(item)) continue;
      const { slug, quantity } = item;
      const product = typeof slug === "string" ? getProductBySlug(slug) : null;
      const variants = product
        ? getProductVariantSelections(product, item.variants)
        : null;
      if (
        typeof slug !== "string" ||
        !product ||
        !variants ||
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        continue;
      }

      const key = getCartLineKey(slug, variants);
      const existing = cartByLine.get(key);
      cartByLine.set(key, {
        slug,
        quantity: Math.min(99, (existing?.quantity ?? 0) + quantity),
        variants,
      });
    }
  }

  const wishlist = Array.isArray(parsed.wishlist)
    ? [...new Set(parsed.wishlist)].filter(
        (slug): slug is string =>
          typeof slug === "string" && Boolean(getProductBySlug(slug)),
      )
    : [];

  return {
    cart: [...cartByLine.values()],
    wishlist,
  };
}

function getCartLineKey(slug: string, variants: ProductVariantSelections) {
  return `${slug}:${JSON.stringify(variants)}`;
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

function addToCart(
  slug: string,
  quantity = 1,
  selectedVariants?: ProductVariantSelections,
) {
  const product = getProductBySlug(slug);
  if (!product || !product.inStock) {
    throw new Error(`Product "${slug}" cannot be added to the cart.`);
  }
  const variants = getProductVariantSelections(product, selectedVariants);
  if (!variants) {
    throw new Error(`Product "${slug}" has invalid variant selections.`);
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    throw new RangeError("Cart quantity must be between 1 and 99.");
  }

  updateStore((current) => {
    const key = getCartLineKey(slug, variants);
    const existing = current.cart.find(
      (item) => getCartLineKey(item.slug, item.variants) === key,
    );
    if (existing) {
      return {
        ...current,
        cart: current.cart.map((item) =>
          getCartLineKey(item.slug, item.variants) === key
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item,
        ),
      };
    }
    return {
      ...current,
      cart: [...current.cart, { slug, quantity, variants }],
    };
  });
}

function setCartQuantity(
  slug: string,
  quantity: number,
  selectedVariants?: ProductVariantSelections,
) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    throw new RangeError("Cart quantity must be between 1 and 99.");
  }
  const product = getProductBySlug(slug);
  const variants = product
    ? getProductVariantSelections(product, selectedVariants)
    : null;
  if (!variants) {
    throw new Error(`Product "${slug}" has invalid variant selections.`);
  }
  const key = getCartLineKey(slug, variants);
  updateStore((current) => ({
    ...current,
    cart: current.cart.map((item) =>
      getCartLineKey(item.slug, item.variants) === key
        ? { ...item, quantity }
        : item,
    ),
  }));
}

function removeFromCart(
  slug: string,
  selectedVariants?: ProductVariantSelections,
) {
  const product = getProductBySlug(slug);
  const variants =
    selectedVariants === undefined
      ? undefined
      : product
        ? getProductVariantSelections(product, selectedVariants)
        : null;
  if (variants === null) {
    throw new Error(`Product "${slug}" has invalid variant selections.`);
  }

  updateStore((current) => ({
    ...current,
    cart: current.cart.filter(
      (item) =>
        item.slug !== slug ||
        (variants !== undefined &&
          getCartLineKey(item.slug, item.variants) !==
            getCartLineKey(slug, variants)),
    ),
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
  const [notifications, setNotifications] = useState<{
    id: number;
    message: string;
  }[]>([]);
  const [toastVisible, setToastVisible] = useState(false);
  const notification = notifications[0] ?? null;
  const showNotification = useCallback((message: string) => {
    setNotifications((current) => [
      { id: Date.now(), message },
      ...current,
    ]);
    setToastVisible(true);
  }, []);
  const clearNotification = useCallback(() => {
    setNotifications([]);
  }, []);
  const handleAddToCart = useCallback(
    (
      slug: string,
      quantity?: number,
      variants?: ProductVariantSelections,
    ) => {
      addToCart(slug, quantity, variants);
      showNotification("Added to cart");
    },
    [showNotification],
  );
  const handleRemoveFromCart = useCallback(
    (slug: string, variants?: ProductVariantSelections) => {
      removeFromCart(slug, variants);
      showNotification("Removed from cart");
    },
    [showNotification],
  );
  const handleToggleWishlist = useCallback(
    (slug: string) => {
      const isRemoving = snapshot.wishlist.includes(slug);
      toggleWishlist(slug);
      showNotification(
        isRemoving ? "Removed from wishlist" : "Added to wishlist",
      );
    },
    [showNotification, snapshot.wishlist],
  );
  const handleRemoveFromWishlist = useCallback(
    (slug: string) => {
      removeFromWishlist(slug);
      showNotification("Removed from wishlist");
    },
    [showNotification],
  );

  useEffect(() => {
    if (!toastVisible) return;
    const timer = window.setTimeout(() => setToastVisible(false), 3000);
    return () => window.clearTimeout(timer);
  }, [toastVisible, notification]);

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
      notification,
      notifications,
      clearNotification,
      addToCart: handleAddToCart,
      setCartQuantity,
      removeFromCart: handleRemoveFromCart,
      toggleWishlist: handleToggleWishlist,
      removeFromWishlist: handleRemoveFromWishlist,
    };
  }, [
    handleAddToCart,
    handleRemoveFromCart,
    handleRemoveFromWishlist,
    handleToggleWishlist,
    clearNotification,
    notification,
    notifications,
    snapshot,
  ]);

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toastVisible && notification &&
        createPortal(
          <div
            key={notification.id}
            role="status"
            aria-live="polite"
            className="flex min-w-[240px] items-center gap-3 rounded-2xl border border-[#e5e9ef] bg-white px-4 py-3.5 text-[#17253d] shadow-[0_18px_50px_rgba(15,23,42,0.22)]"
            style={{
              position: "fixed",
              top: "96px",
              right: "24px",
              zIndex: 2147483647,
            }}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#ecfdf3] text-[#16a34a]">
              <CircleCheck aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#16a34a]">
                UTShop
              </span>
              <span className="mt-0.5 block text-sm font-semibold">
                {notification.message}
              </span>
            </span>
          </div>,
          document.body,
        )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider.");
  }
  return context;
}
