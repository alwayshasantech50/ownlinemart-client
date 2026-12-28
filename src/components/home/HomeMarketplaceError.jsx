"use client";

import Link from "next/link";

import { RefreshCw } from "lucide-react";

const HomeMarketplaceError = () => {
  return (
    <section className="site-container py-16">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <h2 className="text-xl font-bold">
          Marketplace information is unavailable
        </h2>

        <p role="alert" className="mt-3 text-sm text-base-content/60">
          We could not load the latest products and categories. Please try
          again.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn btn-primary"
          >
            <RefreshCw size={17} />
            Try again
          </button>

          <Link href="/explore-products" className="btn btn-outline">
            Explore products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeMarketplaceError;
