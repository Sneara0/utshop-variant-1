"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  CircleCheck,
  CreditCard,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  getProductSlug,
  type Product,
  type ProductVariantSelections,
} from "@/data/products";

type CheckoutFormProps = {
  items: {
    product: Product;
    quantity: number;
    variants?: ProductVariantSelections;
  }[];
  backHref: string;
  backLabel: string;
};

const paymentMethods = [
  {
    id: "bkash",
    label: "bKash",
    detail: "Mobile banking",
    logo: "/payment-methods/bkash.png",
  },
  {
    id: "nagad",
    label: "Nagad",
    detail: "Mobile banking",
    logo: "/payment-methods/nagad.png",
  },
  {
    id: "rocket",
    label: "Rocket",
    detail: "Mobile banking",
    logo: "/payment-methods/rocket.png",
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    detail: "Pay when delivered",
    logo: null,
  },
] as const;

type PaymentMethod = (typeof paymentMethods)[number]["id"];

const districts = [
  "Bagerhat",
  "Bandarban",
  "Barguna",
  "Barishal",
  "Bhola",
  "Bogura",
  "Brahmanbaria",
  "Chandpur",
  "Chattogram",
  "Chapainawabganj",
  "Chuadanga",
  "Cox's Bazar",
  "Cumilla",
  "Dhaka",
  "Dinajpur",
  "Faridpur",
  "Feni",
  "Gaibandha",
  "Gazipur",
  "Gopalganj",
  "Habiganj",
  "Jamalpur",
  "Jashore",
  "Jhalokati",
  "Jhenaidah",
  "Joypurhat",
  "Khagrachhari",
  "Khulna",
  "Kishoreganj",
  "Kurigram",
  "Kushtia",
  "Lakshmipur",
  "Lalmonirhat",
  "Madaripur",
  "Magura",
  "Manikganj",
  "Meherpur",
  "Moulvibazar",
  "Munshiganj",
  "Mymensingh",
  "Naogaon",
  "Narail",
  "Narayanganj",
  "Narsingdi",
  "Natore",
  "Netrokona",
  "Nilphamari",
  "Noakhali",
  "Pabna",
  "Panchagarh",
  "Patuakhali",
  "Pirojpur",
  "Rajbari",
  "Rajshahi",
  "Rangamati",
  "Rangpur",
  "Satkhira",
  "Shariatpur",
  "Sherpur",
  "Sirajganj",
  "Sunamganj",
  "Sylhet",
  "Tangail",
  "Thakurgaon",
] as const;

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-US")}`;
}

const fieldClassName =
  "mt-1.5 h-11 w-full rounded-lg border border-[#dce1e8] bg-white px-3 text-sm text-[#17253d] outline-none transition focus:border-[#ff5a1f] focus:ring-2 focus:ring-[#ff5a1f]/15";

export default function CheckoutForm({
  items,
  backHref,
  backLabel,
}: CheckoutFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const subtotal = items.reduce(
    (total, { product, quantity }) => total + product.price * quantity,
    0,
  );
  const deliveryFee = !selectedDistrict
    ? 0
    : selectedDistrict === "Dhaka"
      ? 150
      : 180;
  const isMobilePayment =
    paymentMethod === "bkash" ||
    paymentMethod === "nagad" ||
    paymentMethod === "rocket";
  const mobilePaymentLabel =
    paymentMethod === "bkash"
      ? "bKash"
      : paymentMethod === "nagad"
        ? "Nagad"
        : "Rocket";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowSuccess(true);
  };

  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748b] transition-colors hover:text-[#ff5a1f]"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {backLabel}
        </Link>

        <div className="mt-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f]">
            Order review
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#17253d]">
            Checkout
          </h1>
          <p className="mt-2 text-sm text-[#64748b]">
            Add your delivery details and review your order.
          </p>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.8fr)]">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[#e5e9ef] bg-white p-4 sm:p-6"
          >
            <section aria-labelledby="contact-details-title">
              <h2
                id="contact-details-title"
                className="mb-4 text-base font-bold uppercase tracking-wide text-[#17253d]"
              >
                Billing details
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold text-[#334155]">
                  Full name <span className="text-[#dc2626]">*</span>
                  <input
                    autoComplete="name"
                    className={fieldClassName}
                    name="fullName"
                    placeholder="Your full name"
                    required
                  />
                </label>
                <label className="text-xs font-semibold text-[#334155]">
                  Phone number <span className="text-[#dc2626]">*</span>
                  <input
                    autoComplete="tel"
                    className={fieldClassName}
                    name="phone"
                    placeholder="+880 1XXX-XXXXXX"
                    required
                    type="tel"
                  />
                </label>
                <label className="text-xs font-semibold text-[#334155] sm:col-span-2">
                  Email address <span className="font-normal text-[#64748b]">(optional)</span>
                  <input
                    autoComplete="email"
                    className={fieldClassName}
                    name="email"
                    placeholder="you@example.com"
                    type="email"
                  />
                </label>
              </div>
            </section>

            <section className="border-t border-[#edf0f4] pt-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold text-[#334155] sm:col-span-2">
                  Street address <span className="text-[#dc2626]">*</span>
                  <textarea
                    autoComplete="street-address"
                    className="mt-1.5 min-h-24 w-full resize-y rounded-lg border border-[#dce1e8] bg-white px-3 py-2.5 text-sm text-[#17253d] outline-none transition placeholder:text-[#94a3b8] focus:border-[#ff5a1f] focus:ring-2 focus:ring-[#ff5a1f]/15"
                    name="address"
                    placeholder="House, road, area"
                    required
                    rows={3}
                  />
                </label>
                <label className="text-xs font-semibold text-[#334155]">
                  District <span className="text-[#dc2626]">*</span>
                  <select
                    autoComplete="address-level2"
                    className={fieldClassName}
                    name="district"
                    onChange={(event) => {
                      setSelectedDistrict(event.target.value);
                      setShowSuccess(false);
                    }}
                    required
                    value={selectedDistrict}
                  >
                    <option value="">Select your district</option>
                    {districts.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold text-[#334155]">
                  Postcode / ZIP <span className="font-normal text-[#64748b]">(optional)</span>
                  <input
                    autoComplete="postal-code"
                    className={fieldClassName}
                    inputMode="numeric"
                    name="postalCode"
                    placeholder="e.g. 1207"
                    type="text"
                  />
                </label>
              </div>
            </section>

            <section
              aria-labelledby="payment-title"
              className="border-t border-[#edf0f4] pt-5"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-[#f4f0ff] text-[#7c3aed]">
                  <CreditCard aria-hidden="true" className="size-4" />
                </span>
                <h2
                  id="payment-title"
                  className="text-base font-bold text-[#17253d]"
                >
                  Payment
                </h2>
              </div>
              <fieldset>
                <legend className="mb-3 text-xs font-medium text-[#64748b]">
                  Select a payment method
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${
                        paymentMethod === method.id
                          ? "border-[#ff5a1f] bg-[#fff9f6] ring-1 ring-[#ff5a1f]/20"
                          : "border-[#e5e9ef] hover:border-[#cbd5e1]"
                      }`}
                    >
                      <input
                        checked={paymentMethod === method.id}
                        className="size-4 shrink-0 accent-[#ff5a1f]"
                        name="paymentMethod"
                        onChange={() => {
                          setPaymentMethod(method.id);
                          setShowSuccess(false);
                        }}
                        type="radio"
                        value={method.id}
                      />
                      <span
                        className={`relative grid h-10 w-[72px] shrink-0 place-items-center overflow-hidden rounded-lg border ${
                          method.logo
                            ? "border-[#edf0f4] bg-white"
                            : "border-[#edf0f4] bg-white text-[#17253d]"
                        }`}
                      >
                        {method.logo ? (
                          <Image
                            src={method.logo}
                            alt=""
                            fill
                            sizes="72px"
                            className="object-contain p-1"
                          />
                        ) : (
                          <Banknote aria-hidden="true" className="size-5" />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[#17253d]">
                          {method.label}
                        </span>
                        <span className="mt-0.5 block text-[10px] text-[#64748b]">
                          {method.detail}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {isMobilePayment && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-semibold text-[#334155]">
                    {mobilePaymentLabel} Number{" "}
                    <span className="text-[#dc2626]">*</span>
                    <input
                      autoComplete="tel"
                      className={fieldClassName}
                      inputMode="tel"
                      name="mobilePaymentNumber"
                      placeholder="01XXXXXXXXX"
                      required
                      type="tel"
                    />
                  </label>
                  <label className="block text-xs font-semibold text-[#334155]">
                    Transaction ID <span className="text-[#dc2626]">*</span>
                    <input
                      autoComplete="off"
                      className={fieldClassName}
                      name="transactionId"
                      placeholder="Enter your transaction ID"
                      required
                      type="text"
                    />
                  </label>
                </div>
              )}
              <p className="mt-3 rounded-xl border border-[#e5e9ef] bg-[#f8fafc] px-4 py-3 text-xs leading-5 text-[#64748b]">
                Payment selection is for display only. Checkout is not
                connected, so no payment will be processed.
              </p>
            </section>

            {showSuccess && (
              <div
                className="flex items-start gap-3 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-[#166534]"
                role="status"
              >
                <CircleCheck
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0"
                />
                <div>
                  <p className="text-sm font-bold">
                    {paymentMethod === "cod"
                      ? "Order placed successfully"
                      : "Payment successful"}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#15803d]">
                    Demo checkout completed. No real payment was processed.
                  </p>
                </div>
              </div>
            )}

            <button
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#ff5a1f] px-5 text-sm font-bold text-white transition-colors hover:bg-[#e64a1b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f]"
              type="submit"
            >
              Place order
            </button>
          </form>

          <aside className="rounded-2xl border border-[#e5e9ef] bg-white p-4 sm:p-6 lg:sticky lg:top-40">
            <h2 className="text-base font-bold text-[#17253d]">
              Order summary
            </h2>

            <div className="mt-4 space-y-2">
              {items.map(({ product, quantity, variants }) => {
                const variantSummary = Object.entries(variants ?? {})
                  .map(([name, value]) => `${name}: ${value}`)
                  .join(" · ");

                return (
                  <Link
                    key={`${getProductSlug(product.name)}:${JSON.stringify(variants ?? {})}`}
                    href={`/product/${getProductSlug(product.name)}`}
                    className="flex gap-3 rounded-xl border border-[#edf0f4] p-3 transition-colors hover:border-[#ff5a1f]/50"
                  >
                    <span className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-[#f7f8fa]">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="80px"
                        className="object-contain p-2"
                      />
                    </span>
                    <span className="min-w-0 self-center">
                      <span className="line-clamp-2 block text-sm font-semibold leading-5 text-[#17253d]">
                        {product.name}
                      </span>
                      <span className="mt-1 block text-xs text-[#64748b]">
                        {product.brand} · Qty {quantity}
                      </span>
                      {variantSummary && (
                        <span className="mt-1 block text-xs text-[#64748b]">
                          {variantSummary}
                        </span>
                      )}
                      <span className="mt-1 block text-sm font-bold text-[#ff5a1f]">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4 text-[#64748b]">
                <dt>Items subtotal</dt>
                <dd className="font-semibold text-[#17253d]">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-[#64748b]">
                <dt>Delivery fee</dt>
                <dd className="font-semibold text-[#17253d]">
                  {formatPrice(deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-[#edf0f4] pt-3 font-bold text-[#17253d]">
                <dt>Total</dt>
                <dd>{formatPrice(subtotal + deliveryFee)}</dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-[#edf0f4] pt-4">
              <p className="text-xs leading-5 text-[#64748b]">
                Delivery fee is ৳150 within Dhaka and ৳180 outside Dhaka.
                Prices are shown in Bangladeshi Taka.
              </p>
              <Link
                href="/products"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#ff5a1f] transition-colors hover:text-[#e64a1b]"
              >
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
