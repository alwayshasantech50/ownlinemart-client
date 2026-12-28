import { Suspense } from "react";

import BrandIntro from "@/components/home/BrandIntro";

import WhyChooseUs from "@/components/home/WhyChooseUs";

import HowItWorks from "@/components/home/HowItWorks";

import SellerInvitation from "@/components/home/SellerInvitation";

import HomeMarketplaceContent, {
  HomeMarketplaceLoading,
} from "@/components/home/HomeMarketplaceContent";

import RecentlyViewedProducts from "@/components/products/RecentlyViewedProducts";

const HomePage = () => {
  return (
    <>
      <BrandIntro />

      <Suspense fallback={<HomeMarketplaceLoading />}>
        <HomeMarketplaceContent />
      </Suspense>

      <RecentlyViewedProducts className="site-container py-12 sm:py-16" />

      <WhyChooseUs />

      <HowItWorks />

      <SellerInvitation />
    </>
  );
};

export default HomePage;