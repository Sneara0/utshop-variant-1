import Image from "next/image";

export default function InbertecBanner() {
  return (
    <section
      aria-label="Inbertec crystal clear voice calls"
      className="w-full bg-[#f7f8fa] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <Image
          src="/banners/inbertec-voice-calls.png"
          alt="Inbertec headset banner promoting crystal clear voice calls"
          width={1232}
          height={347}
          sizes="(max-width: 1320px) 100vw, 1264px"
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}
