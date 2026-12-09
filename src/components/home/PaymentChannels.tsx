import Image from "next/image";

export default function PaymentChannels() {
  return (
    <section
      aria-label="Payment channels"
      className="w-full border-t border-[#e8ebf0] bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Image
          src="/payment-options-banner.png"
          alt="Payment channels showing accepted cards, mobile banking, internet banking, and e-wallet logos."
          width={3678}
          height={1784}
          sizes="(max-width: 1320px) 100vw, 1320px"
          className="block h-auto w-full"
        />
        <p className="mt-2 text-left text-[11px] text-[#7b818a]">
          Payment logos are shown for display; checkout is not connected yet.
        </p>
      </div>
    </section>
  );
}
