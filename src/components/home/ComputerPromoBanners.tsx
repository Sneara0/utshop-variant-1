import Image from "next/image";

const banners = [
  {
    src: "/banners/laptop-slick-efficient.png",
    alt: "Laptop promotion featuring a woman holding a laptop",
    width: 604,
    height: 260,
  },
  {
    src: "/banners/desktop-all-in-one.png",
    alt: "Desktop and all-in-one computer promotion",
    width: 604,
    height: 268,
  },
];

export default function ComputerPromoBanners() {
  return (
    <section
      aria-label="Laptop and desktop promotions"
      className="w-full bg-[#f7f8fa] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
          {banners.map((banner) => (
            <Image
              key={banner.src}
              src={banner.src}
              alt={banner.alt}
              width={banner.width}
              height={banner.height}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="block h-auto w-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
