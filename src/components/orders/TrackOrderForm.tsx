"use client";

import { useState, type FormEvent } from "react";
import { Hash, Phone, Search } from "lucide-react";

export default function TrackOrderForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <form
        className="mt-8"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-bold text-[#334155]">
            Order number <span className="text-[#ff5a1f]">*</span>
            <span className="relative mt-2 block">
              <Hash
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]"
              />
              <input
                autoComplete="off"
                className="h-[52px] w-full rounded-xl border border-[#dde2ea] bg-[#f8fafc] pl-10 pr-3 text-sm font-medium text-[#17253d] shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] outline-none transition-all placeholder:font-normal placeholder:text-[#94a3b8] hover:border-[#cbd2dc] focus:border-[#ff5a1f] focus:bg-white focus:ring-4 focus:ring-[#ff5a1f]/10"
                name="orderNumber"
                onChange={() => setSubmitted(false)}
                placeholder="e.g. UT-2026-00123"
                required
              />
            </span>
          </label>

          <label className="block text-xs font-bold text-[#334155]">
            Phone number used at checkout{" "}
            <span className="text-[#ff5a1f]">*</span>
            <span className="relative mt-2 block">
              <Phone
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]"
              />
              <input
                autoComplete="tel"
                className="h-[52px] w-full rounded-xl border border-[#dde2ea] bg-[#f8fafc] pl-10 pr-3 text-sm font-medium text-[#17253d] shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] outline-none transition-all placeholder:font-normal placeholder:text-[#94a3b8] hover:border-[#cbd2dc] focus:border-[#ff5a1f] focus:bg-white focus:ring-4 focus:ring-[#ff5a1f]/10"
                inputMode="tel"
                name="phone"
                onChange={() => setSubmitted(false)}
                placeholder="+880 1XXX-XXXXXX"
                required
                type="tel"
              />
            </span>
          </label>
        </div>

        <button
          className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff5a1f] to-[#f24b16] px-5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(255,90,31,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(255,90,31,0.30)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] active:translate-y-0"
          type="submit"
        >
          <Search aria-hidden="true" className="size-4" />
          Check order status
        </button>
      </form>

      {submitted && (
        <p
          className="mt-4 rounded-xl border border-[#f4d7a1] bg-[#fff9ed] px-4 py-3 text-xs leading-5 text-[#805b18]"
          role="status"
        >
          Live tracking is not connected yet, so your details were not sent.
          Please contact support for an update.
        </p>
      )}
    </>
  );
}
