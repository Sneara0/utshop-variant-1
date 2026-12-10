import Image from "next/image";
import Link from "next/link";
import {
  CircleHelp,
  ExternalLink,
  FileText,
  MapPin,
  Mail,
  Package,
  Phone,
  Play,
  RefreshCw,
  Tag,
  Truck,
  UserRound,
} from "lucide-react";

const quickLinks = [
  { label: "My Account", href: "/#top", icon: UserRound },
  { label: "Blog", href: "/#shop-by-category", icon: FileText },
  { label: "Track Order", href: "/track-order", icon: Package },
  { label: "Offers", href: "/offers", icon: Tag },
  { label: "About Us", href: "/#top", icon: CircleHelp },
];

const serviceLinks = [
  { label: "Contact Us", href: "mailto:info@utechinfusion.com", icon: Mail },
  { label: "FAQs", href: "mailto:info@utechinfusion.com", icon: CircleHelp },
  { label: "Return Policy", href: "mailto:info@utechinfusion.com", icon: RefreshCw },
  { label: "Shipping Infos", href: "mailto:info@utechinfusion.com", icon: Truck },
];

const legalLinks = [
  "About Us",
  "Terms & Conditions",
  "Return Policy",
  "Warranty Policy",
  "Privacy Policy",
];

const linkClass =
  "inline-flex items-center gap-2 text-sm text-white/90 transition-colors hover:text-[#ff5a1f]";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#111827] text-white">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-40 size-[420px] rounded-full bg-[#ff5a1f]/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 py-12 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-12 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1fr] lg:gap-12 lg:px-8 lg:py-14">
        <section aria-label="Newsletter" className="sm:col-span-2 lg:col-span-1">
          <Link
            href="/"
            className="inline-flex items-center gap-2"
            aria-label="UTShop home"
          >
            <Image
              src="/auth/utshop-icon.png"
              alt=""
              width={32}
              height={32}
              className="size-[34px]"
            />
            <Image
              src="/auth/utshop-heading.png"
              alt="UTShop"
              width={256}
              height={83}
              className="h-auto w-[150px]"
            />
          </Link>
          <p className="mt-5 max-w-[340px] text-sm leading-6 text-white/65">
            Shop smarter with practical tech, useful updates, and members-only
            offers from UTShop.
          </p>
          <div className="mt-6 max-w-[360px]">
            <label htmlFor="footer-email" className="sr-only">
              Your email address
            </label>
            <div className="flex rounded-xl border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur">
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 rounded-lg bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/45"
              />
              <button
                type="button"
                className="rounded-lg bg-[#ff5a1f] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e64a1b]"
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>

        <nav aria-label="Quick links">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#ff7a45]">
            Quick links
          </h2>
          <ul className="mt-5 space-y-3.5">
            {quickLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link href={href} className={linkClass}>
                  <Icon
                    className="size-4 shrink-0 text-[#ff5a1f]"
                    strokeWidth={2}
                  />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Customer service">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#ff7a45]">
            Customer service
          </h2>
          <ul className="mt-5 space-y-3.5">
            {serviceLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} className={linkClass}>
                  <Icon
                    className="size-4 shrink-0 text-[#ff5a1f]"
                    strokeWidth={2}
                  />
                  {label}
                  {label === "Shipping Infos" && (
                    <ExternalLink
                      aria-hidden="true"
                      className="size-3 text-white/80"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-label="Contact information">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#ff7a45]">
            Contact info
          </h2>
          <ul className="mt-5 space-y-4">
            <li>
              <a href="mailto:info@utechinfusion.com" className={linkClass}>
                <Mail className="size-4 shrink-0 text-[#ff5a1f]" />
                info@utechinfusion.com
              </a>
            </li>
            <li>
              <a href="tel:+8801329654996" className={linkClass}>
                <Phone className="size-4 shrink-0 text-[#ff5a1f]" />
                +880 1329 654996
              </a>
            </li>
            <li className="flex items-start gap-2 text-sm leading-6 text-white/90">
              <MapPin className="mt-1 size-4 shrink-0 text-[#ff5a1f]" />
              <span>Dhaka, Bangladesh</span>
            </li>
          </ul>
        </section>
      </div>

      <div className="border-t border-white/10 bg-black/10">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
          <nav
            aria-label="Legal links"
            className="flex flex-wrap gap-x-7 gap-y-3 py-5"
          >
            {legalLinks.map((label) => (
              <Link
                key={label}
                href="/#top"
                className="text-sm text-white/90 transition-colors hover:text-[#ff5a1f]"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-5 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2"
                aria-label="UTShop home"
              >
                <Image
                  src="/auth/utshop-icon.png"
                  alt=""
                  width={32}
                  height={32}
                  className="size-8"
                />
                <Image
                  src="/auth/utshop-heading.png"
                  alt="UTShop"
                  width={256}
                  height={83}
                  className="h-auto w-[120px]"
                />
              </Link>
              <p className="text-sm text-white/60">
                © 2026 All rights reserved.
              </p>
            </div>
            <div className="flex items-center gap-3" aria-label="Social media">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid size-10 place-items-center rounded-full bg-[#1877f2] text-white transition-transform hover:scale-105"
              >
                <span aria-hidden="true" className="pt-1 text-2xl font-bold leading-none">
                  f
                </span>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#ff5a1f] via-[#f03e68] to-[#9b36b7] text-white transition-transform hover:scale-105"
              >
                <span
                  aria-hidden="true"
                  className="relative grid size-[19px] place-items-center rounded-[6px] border-2 border-current"
                >
                  <span className="size-2 rounded-full border-2 border-current" />
                  <span className="absolute right-[2px] top-[2px] size-[3px] rounded-full bg-current" />
                </span>
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="grid size-10 place-items-center rounded-full bg-[#ff0000] text-white transition-transform hover:scale-105"
              >
                <Play className="size-5" fill="currentColor" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <a
        href="https://wa.me/8801329654996"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with UTShop on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid size-[42px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_0_0_8px_rgba(37,211,102,0.24)] transition-transform hover:scale-105 sm:bottom-6 sm:right-6 sm:size-[60px] lg:bottom-32"
      >
        <svg
          aria-hidden="true"
          className="size-8"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.1-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.58-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.793.372s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.711.226 1.358.194 1.87.118.571-.085 1.758-.718 2.006-1.412.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.82 9.82 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.888-9.884 2.64.001 5.122 1.03 6.99 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.438 9.884-9.888 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.893c0 2.096.547 4.142 1.588 5.946L0 24l6.335-1.662a11.933 11.933 0 0 0 5.708 1.454h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.475-8.411z" />
        </svg>
      </a>
    </footer>
  );
}
