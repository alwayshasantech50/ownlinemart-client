import Link from "next/link";
import { PackageSearch } from "lucide-react";
import ProductSearch from "@/components/shared/ProductSearch";

import {
    productCategories,
} from "@/lib/productCategories";

export const metadata = {
    title: "Explore Products",
};

const ExploreProductsPage = async ({ searchParams }) => {
    const params = await searchParams;

    const search =
        typeof params.search === "string"
            ? params.search.trim().slice(0, 100)
            : "";

    const selectedCategory = productCategories.find(
        (category) => category.slug === params.category
    );

    return (
        <section className="site-container py-12 sm:py-16">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Explore products.
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-slate-600">
                Discover digital assets for your next
                creative project.
            </p>

            <div className="mt-8 max-w-2xl">
                <ProductSearch
                    key={`${search}-${selectedCategory?.slug || ""}`}
                    defaultValue={search}
                    category={selectedCategory?.slug || ""}
                />
            </div>

            {(search || selectedCategory) && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    {search && (
                        <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-800">
                            Search: {search}
                        </span>
                    )}

                    {selectedCategory && (
                        <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-800">
                            {selectedCategory.name}
                        </span>
                    )}

                    <Link
                        href="/explore-products"
                        className="text-sm font-semibold text-primary hover:underline"
                    >
                        Clear filters
                    </Link>
                </div>
            )}

            <div className="mt-10 rounded-3xl border border-base-300 bg-white px-6 py-20 text-center">
                <PackageSearch
                    size={48}
                    aria-hidden="true"
                    className="mx-auto text-primary"
                />

                <h2 className="mt-5 text-xl font-bold">
                    Product catalogue coming soon
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                    Search and category navigation are ready.
                    Product listings will appear here once the
                    marketplace database is connected.
                </p>
            </div>
        </section>
    );
};

export default ExploreProductsPage;