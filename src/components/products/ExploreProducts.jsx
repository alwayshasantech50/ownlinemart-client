"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useRouter, useSearchParams } from "next/navigation";

import { motion, useReducedMotion } from "motion/react";

import {
  ChevronLeft,
  ChevronRight,
  PackageSearch,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { publicApiFetch } from "@/lib/public-api-fetch";

import PublicProductCard from "./PublicProductCard";

import AIProductFinder from "./AIProductFinder";

import RecentlyViewedProducts from "./RecentlyViewedProducts";

const sortOptions = [
  { value: "recent", label: "Recently added" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Best selling" },
];

const fileTypes = ["ZIP", "PDF", "JPG", "PNG", "WEBP"];

const queryFields = [
  "search",
  "category",
  "minPrice",
  "maxPrice",
  "rating",
  "fileType",
  "sort",
  "page",
];

const Field = ({ label, children }) => (
  <label className="block space-y-2">
    <span className="text-sm font-semibold">{label}</span>

    {children}
  </label>
);

const ExploreProducts = () => {
  const router = useRouter();

  const searchParams = useSearchParams();

  const reduceMotion = useReducedMotion();

  const queryString = searchParams.toString();

  const [response, setResponse] = useState(null);

  const [categories, setCategories] = useState([]);

  const [attempt, setAttempt] = useState(0);

  const requestKey = `${queryString}:${attempt}`;

  useEffect(() => {
    let ignore = false;

    const loadProducts = async () => {
      try {
        const current = new URLSearchParams(queryString);

        const params = new URLSearchParams();

        for (const field of queryFields) {
          const value = current.get(field);

          if (value && !(field === "category" && value === "all")) {
            params.set(field, value);
          }
        }

        params.set("pageSize", "9");

        const data = await publicApiFetch(
          `/api/products/public?${params.toString()}`,
        );

        if (!ignore) {
          setCategories(data.categories);

          setResponse({
            key: requestKey,
            data,
            error: "",
          });
        }
      } catch (error) {
        if (!ignore) {
          setResponse({
            key: requestKey,
            data: null,
            error: error.message,
          });
        }
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [queryString, requestKey]);

  const loading = response?.key !== requestKey;

  const data = loading ? null : response?.data;

  const error = loading ? "" : response?.error;

  const products = data?.products || [];

  const pagination = data?.pagination;

  const selectedCategory = searchParams.get("category") || "";

  const categoryValue =
    categories.find(
      (item) => item.slug === selectedCategory || item._id === selectedCategory,
    )?.slug || "";

  const handleFilters = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const params = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
      const cleanValue = String(value).trim();

      if (cleanValue) {
        params.set(key, cleanValue);
      }
    }

    const query = params.toString();

    router.push(query ? `/explore-products?${query}` : "/explore-products");
  };

  const getPageLink = (page) => {
    const params = new URLSearchParams(queryString);

    params.set("page", String(page));

    return `/explore-products?${params.toString()}`;
  };

  return (
    <section className="min-h-screen bg-base-200/40">
      <div className="border-b border-base-300 bg-base-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Explore products
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
              Discover digital resources created by independent designers and
              developers.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AIProductFinder
          returnTo={
            queryString
              ? `/explore-products?${queryString}`
              : "/explore-products"
          }
        />

        <form
          key={`${queryString}-${categories.length}`}
          onSubmit={handleFilters}
          className="rounded-2xl border border-base-300 bg-base-100 p-5"
        >
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                name="search"
                type="search"
                aria-label="Search digital products"
                defaultValue={searchParams.get("search") || ""}
                maxLength={100}
                placeholder="Search templates, creators, UI kits..."
                className="input w-full pl-11"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Search products
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-base-300 pt-5">
            <SlidersHorizontal size={19} />

            <h2 className="font-bold">Filters</h2>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Category">
              <select
                name="category"
                defaultValue={categoryValue}
                className="select w-full"
              >
                <option value="">All categories</option>

                {categories.map((category) => (
                  <option key={category._id} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Minimum price (BDT)">
              <input
                name="minPrice"
                type="number"
                min="0"
                max="100000"
                step="0.01"
                defaultValue={searchParams.get("minPrice") || ""}
                placeholder="0"
                className="input w-full"
              />
            </Field>

            <Field label="Maximum price (BDT)">
              <input
                name="maxPrice"
                type="number"
                min="0"
                max="100000"
                step="0.01"
                defaultValue={searchParams.get("maxPrice") || ""}
                placeholder="Any price"
                className="input w-full"
              />
            </Field>

            <Field label="Minimum rating">
              <select
                name="rating"
                defaultValue={searchParams.get("rating") || ""}
                className="select w-full"
              >
                <option value="">All ratings</option>

                <option value="3">3 stars and above</option>

                <option value="4">4 stars and above</option>

                <option value="4.5">4.5 stars and above</option>

                <option value="5">5 stars</option>
              </select>
            </Field>

            <Field label="File type">
              <select
                name="fileType"
                defaultValue={searchParams.get("fileType") || ""}
                className="select w-full"
              >
                <option value="">All file types</option>

                {fileTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Sort by">
              <select
                name="sort"
                defaultValue={searchParams.get("sort") || "recent"}
                className="select w-full"
              >
                {sortOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-3">
            <Link href="/explore-products" className="btn btn-ghost">
              Clear filters
            </Link>

            <button type="submit" className="btn btn-primary">
              Apply filters
            </button>
          </div>
        </form>

        <div className="mt-8">
          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <span
                role="status"
                aria-label="Loading products"
                className="loading loading-spinner loading-lg text-primary"
              />
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
              <p role="alert" className="text-error">
                {error}
              </p>

              <button
                type="button"
                onClick={() => setAttempt((previous) => previous + 1)}
                className="btn btn-primary mt-5"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              <p className="mb-5 text-sm text-slate-500">
                {pagination?.total || 0} products found
              </p>

              {products.length === 0 ? (
                <div className="rounded-2xl border border-base-300 bg-base-100 px-6 py-16 text-center">
                  <PackageSearch size={48} className="mx-auto text-primary" />

                  <h2 className="mt-5 text-xl font-bold">
                    No matching products
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Try another search or adjust your filters.
                  </p>

                  <Link
                    href="/explore-products"
                    className="btn btn-primary mt-5"
                  >
                    Clear filters
                  </Link>
                </div>
              ) : (
                <motion.div
                  key={queryString}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {products.map((product) => (
                    <PublicProductCard key={product._id} product={product} />
                  ))}
                </motion.div>
              )}

              {pagination?.totalPages > 1 && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  {pagination.page > 1 ? (
                    <Link
                      href={getPageLink(pagination.page - 1)}
                      className="btn btn-outline"
                    >
                      <ChevronLeft size={18} />
                      Previous
                    </Link>
                  ) : (
                    <button disabled className="btn btn-outline">
                      Previous
                    </button>
                  )}

                  <span className="text-sm font-medium">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>

                  {pagination.page < pagination.totalPages ? (
                    <Link
                      href={getPageLink(pagination.page + 1)}
                      className="btn btn-outline"
                    >
                      Next
                      <ChevronRight size={18} />
                    </Link>
                  ) : (
                    <button disabled className="btn btn-outline">
                      Next
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
        <RecentlyViewedProducts className="mt-12" />
      </div>
    </section>
  );
};

export default ExploreProducts;
