import { Suspense } from "react";

import BrandIntro from "@/components/home/BrandIntro";

import WhyChooseUs from "@/components/home/WhyChooseUs";

import HowItWorks from "@/components/home/HowItWorks";

import SellerInvitation from "@/components/home/SellerInvitation";

import HomeMarketplaceContent, {
  HomeMarketplaceLoading,
} from "@/components/home/HomeMarketplaceContent";

const HomePage = () => {
  return (
    <>
      <BrandIntro />

      <Suspense
        fallback={<HomeMarketplaceLoading />}
      >
        <HomeMarketplaceContent />
      </Suspense>

      <WhyChooseUs />

      <HowItWorks />

      <SellerInvitation />
    </>
  );
};

export default HomePage;