import { getMarketplaceHome } from "@/lib/marketplace-home";

import Categories from "./Categories";

import HomeProductSection from "./HomeProductSection";

import FeaturedCreators from "./FeaturedCreators";

import MarketplaceStats from "./MarketplaceStats";

import HomeMarketplaceError from "./HomeMarketplaceError";

import HomeCustomerReviews from "./HomeCustomerReviews";

export const HomeMarketplaceLoading = () => {
  return (
    <section
      role="status"
      aria-label="Loading marketplace products"
      className="site-container py-16"
    >
      <div className="skeleton h-9 w-56 max-w-full" />

      <div className="mt-4 skeleton h-5 w-80 max-w-full" />

      <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="rounded-2xl border border-base-300 p-4">
            <div className="skeleton aspect-[3/2] w-full" />

            <div className="mt-5 skeleton h-5 w-3/4" />

            <div className="mt-3 skeleton h-4 w-1/2" />
          </div>
        ))}
      </div>
    </section>
  );
};

const HomeMarketplaceContent = async () => {
  let data;

  try {
    data = await getMarketplaceHome();
  } catch (error) {
    console.error("Homepage data unavailable:", error.message);

    return <HomeMarketplaceError />;
  }

  return (
    <>
      <MarketplaceStats summary={data.summary} />

      <Categories categories={data.categories} />

      <HomeProductSection
        title="Featured products."
        description="Discover standout digital resources from our marketplace."
        products={data.featuredProducts}
        featuredLayout
        alternate
      />

      <HomeProductSection
        title="Best-selling products."
        description="Explore digital products customers have purchased most often."
        products={data.bestSellingProducts}
        href="/explore-products?sort=popular"
        emptyMessage="No product sales have been recorded yet."
      />

      <HomeProductSection
        title="Latest arrivals."
        description="Discover recently added digital products from our creators."
        products={data.latestProducts}
        href="/explore-products?sort=recent"
        alternate
      />

      <FeaturedCreators creators={data.featuredCreators} />

      <HomeCustomerReviews reviews={data.customerReviews || []} />
    </>
  );
};

export default HomeMarketplaceContent;
