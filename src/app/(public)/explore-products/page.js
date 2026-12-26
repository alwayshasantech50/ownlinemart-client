import { Suspense } from "react";

import ExploreProducts from "@/components/products/ExploreProducts";

export const metadata = {
    title: "Explore Products | OwnlineMart",

    description:
        "Discover premium digital resources, templates, UI kits, graphics and creative assets.",
};

const ExploreProductsPage = () => {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-96 items-center justify-center">
                    <span
                        role="status"
                        aria-label="Loading marketplace"
                        className="loading loading-spinner loading-lg text-primary"
                    />
                </div>
            }
        >
            <ExploreProducts />
        </Suspense>
    );
};

export default ExploreProductsPage;