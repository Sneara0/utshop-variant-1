import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Info, PackageSearch } from "lucide-react";
import TrackOrderForm from "@/components/orders/TrackOrderForm";

export const metadata: Metadata = {
  title: "Track Your Order | UTShop",
  description: "Check your order tracking availability at UTShop.",
};

export default function TrackOrderPage() {
  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748b]">
          <Link className="transition-colors hover:text-[#ff5a1f]" href="/">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span className="font-medium text-[#17253d]">Track order</span>
        </nav>

        <div className="mt-6 grid lg:grid-cols-[0.88fr_1.12fr]">
          <div className="p-5 sm:p-8 lg:p-10">
            <span className="grid size-12 place-items-center rounded-xl bg-[#fff1eb] text-[#ff5a1f]">
              <PackageSearch aria-hidden="true" className="size-6" />
            </span>
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f]">
              Order updates
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#17253d] sm:text-[38px]">
              Track your order
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#64748b]">
              Enter the order number and phone number used at checkout to check
              your delivery status.
            </p>

            <TrackOrderForm />

            <p className="mt-4 flex gap-2.5 rounded-xl border border-[#e5e9ef] bg-[#f8fafc] px-4 py-3 text-xs leading-5 text-[#64748b]">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-[#64748b]"
              />
              <span>
                Live tracking is not connected yet. Submitting this form will
                not send or save your details.
              </span>
            </p>
          </div>

          <div className="relative min-h-[420px] bg-[#f6fbff] lg:min-h-full">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,90,31,0.12),transparent_34%)]"
            />
            <Image
              src="/track-order/tracking-illustration.png"
              alt="Real-time delivery tracking illustration"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              priority
              className="object-contain p-5 sm:p-8"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
