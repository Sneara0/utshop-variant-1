import HeroSlider from "@/components/home/HeroSlider";
import CategorySection from "@/components/home/CategorySection";
import ComputerPromoBanners from "@/components/home/ComputerPromoBanners";
import SmartHomeBanner from "@/components/home/SmartHomeBanner";
import CategoryProductSections from "@/components/home/CategoryProductSections";
import NewArrivals from "@/components/home/NewArrivals";
import BestSellingProducts from "@/components/home/BestSellingProducts";
import InbertecBanner from "@/components/home/InbertecBanner";
import AuthorizedBrands from "@/components/home/AuthorizedBrands";
import PaymentChannels from "@/components/home/PaymentChannels";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-[#f7f8fa]">
      <HeroSlider />
      <CategorySection />
      <ComputerPromoBanners />
     
      <CategoryProductSections />
      <NewArrivals />
       <SmartHomeBanner />
      <BestSellingProducts />
      <InbertecBanner />
      <AuthorizedBrands />
      <PaymentChannels />
    </main>
  );
}
