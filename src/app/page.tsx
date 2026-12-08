import HeroSlider from "@/components/home/HeroSlider";
import CategorySection from "@/components/home/CategorySection";
import ComputerPromoBanners from "@/components/home/ComputerPromoBanners";
import CategoryProductSections from "@/components/home/CategoryProductSections";
import NewArrivals from "@/components/home/NewArrivals";
import PopularProducts from "@/components/home/PopularProducts";
import InbertecBanner from "@/components/home/InbertecBanner";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-[#f7f8fa]">
      <HeroSlider />
      <CategorySection />
      <ComputerPromoBanners />
      <CategoryProductSections />
      <NewArrivals />
      <PopularProducts />
      <InbertecBanner />
    </main>
  );
}
