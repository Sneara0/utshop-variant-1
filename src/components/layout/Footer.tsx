import Image from "next/image";
import Link from "next/link";
import {
  CircleHelp,
  ExternalLink,
  FileText,
  Mail,
  MessageCircle,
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
  { label: "Track Order", href: "/#top", icon: Package },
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
    <footer className="relative bg-[#111827] text-white">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 py-10 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-12 lg:grid-cols-[1.15fr_1.1fr_1.1fr_1.2fr] lg:gap-12 lg:px-8 lg:py-12">
        <section aria-label="Newsletter">
          <Link
            href="/"
            className="inline-flex items-center gap-2"
            aria-label="UTShop home"
          >
            <Image
              src="/logo/icon-512x512.png"
              alt=""
              width={34}
              height={34}
              className="size-[34px] rounded-sm bg-white object-contain"
            />
            <span className="text-[23px] font-extrabold tracking-tight">
              <span className="text-[#ff5a1f]">ut</span>shop
            </span>
          </Link>
          <p className="mt-5 max-w-[270px] text-sm leading-6 text-[#ff5a1f]">
            Get your special offers, Coupons &amp; More...
          </p>
          <div
            className="mt-4 inline-flex overflow-hidden rounded-md bg-white text-xs"
            role="group"
            aria-label="Newsletter subscription options"
          >
            <button
              type="button"
              aria-pressed="true"
              className="bg-[#ff5a1f] px-3 py-2 font-medium text-white"
            >
              Subscribe
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="px-3 py-2 font-medium text-[#374151]"
            >
              Unsubscribe
            </button>
          </div>
          <div className="mt-4 flex max-w-[320px] flex-col gap-3">
            <label htmlFor="footer-email" className="sr-only">
              Your email address
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="Your email address"
              className="h-[42px] rounded-lg border border-[#d1d5db] bg-white px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7280] focus:border-[#ff5a1f] focus:ring-2 focus:ring-[#ff5a1f]/30"
            />
            <button
              type="button"
              className="h-[42px] rounded-lg border border-white bg-[#ff5a1f] text-sm font-medium text-white transition-colors hover:bg-[#e64a1b]"
            >
              Subscribe
            </button>
          </div>
        </section>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-bold text-[#ff5a1f]">Quick Links</h2>
          <ul className="mt-6 space-y-4">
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
          <h2 className="text-sm font-bold text-[#ff5a1f]">Customer Service</h2>
          <ul className="mt-6 space-y-4">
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
          <h2 className="text-sm font-bold text-[#ff5a1f]">Contact Info</h2>
          <ul className="mt-6 space-y-4">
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
            <li>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                <ExternalLink className="size-4 shrink-0 text-[#ff5a1f]" />
                Facebook Messenger
                <ExternalLink
                  aria-hidden="true"
                  className="size-3 text-white/80"
                />
              </a>
            </li>
          </ul>
        </section>
      </div>

      <div className="border-t border-white/15">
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
                  src="/logo/icon-512x512.png"
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 rounded-sm bg-white object-contain"
                />
                <span className="text-xl font-extrabold tracking-tight">
                  <span className="text-[#ff5a1f]">ut</span>shop
                </span>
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
        href="mailto:info@utechinfusion.com"
        aria-label="Chat with UTShop support"
        className="fixed bottom-6 right-6 z-50 grid size-[60px] place-items-center rounded-full bg-[#ff5a1f] text-white shadow-[0_0_0_10px_rgba(255,90,31,0.28)] transition-transform hover:scale-105"
      >
        <MessageCircle className="size-7" strokeWidth={2.2} />
      </a>
    </footer>
  );
}
