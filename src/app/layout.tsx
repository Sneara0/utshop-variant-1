import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GsapProvider from "@/components/shared/GsapProvider";
import SmoothScrollProvider from "@/components/shared/SmoothScrollProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { StoreProvider } from "@/components/store/StoreProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UTShop",
  description: "UTShop online store",
  icons: {
    icon: "/logo/icon-512x512.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <GsapProvider>
          <SmoothScrollProvider>
            <StoreProvider>
              <Header
                brand={
                  <Link href="/" className="flex shrink-0 items-center gap-1.5" aria-label="UTShop home">
                    <Image
                      src="/logo/icon-512x512.png"
                      alt=""
                      width={30}
                      height={30}
                      priority
                      className="size-[30px] object-contain"
                    />
                    <Image
                      src="/logo/name (1).png"
                      alt="UTShop"
                      width={156}
                      height={52}
                      priority
                      className="h-[34px] w-auto object-contain"
                    />
                  </Link>
                }
              />
              {children}
              <Footer />
            </StoreProvider>
          </SmoothScrollProvider>
        </GsapProvider>
      </body>
    </html>
  );
}
