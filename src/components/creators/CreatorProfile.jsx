"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Package,
  Store,
  UserRound,
} from "lucide-react";

import { publicApiFetch } from "@/lib/public-api-fetch";

import PublicProductCard from "@/components/products/PublicProductCard";

const CreatorProfile = ({ sellerId }) => {
  const reduceMotion = useReducedMotion();

  const [page, setPage] = useState(1);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadCreator = async () => {
      try {
        const data = await publicApiFetch(
          `/api/products/public/creators/${encodeURIComponent(sellerId)}?page=${page}`,
        );

        if (!ignore) {
          setResult(data);
          setError("");
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadCreator();

    return () => {
      ignore = true;
    };
  }, [sellerId, page, retry]);

  const changePage = (nextPage) => {
    setLoading(true);

    setPage(nextPage);
  };

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span
          role="status"
          aria-label="Loading creator profile"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p role="alert" className="text-error">
          {error}
        </p>

        <button
          type="button"
          className="btn btn-primary mt-5"
          onClick={() => {
            setLoading(true);
            setRetry((previous) => previous + 1);
          }}
        >
          Try again
        </button>

        <div className="mt-5">
          <Link href="/explore-products" className="text-sm text-primary">
            Back to marketplace
          </Link>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const { creator, products, pagination } = result;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/explore-products"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
      >
        <ArrowLeft size={17} />
        Back to marketplace
      </Link>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-3xl border border-base-300 bg-base-100"
      >
        <div className="h-28 bg-gradient-to-r from-violet-900 via-violet-700 to-purple-500 sm:h-40" />

        <div className="relative px-6 pb-8 sm:px-10">
          <div className="-mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-end">
            <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-base-100 bg-violet-100 text-primary shadow-md">
              {creator.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="size-full object-cover"
                />
              ) : (
                <UserRound size={38} />
              )}
            </div>

            <div className="pb-1">
              <h1 className="text-2xl font-bold sm:text-3xl">{creator.name}</h1>

              <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <Store size={16} />
                Marketplace creator
              </div>
            </div>
          </div>

          {creator.bio && (
            <p className="mt-6 max-w-3xl whitespace-pre-wrap text-sm leading-7 text-base-content/70">
              {creator.bio}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-5 border-t border-base-300 pt-6 text-sm">
            <div className="flex items-center gap-2">
              <Package size={18} className="text-primary" />

              <span className="font-semibold">
                {creator.totalProducts} published products
              </span>
            </div>

            {creator.joinedAt && (
              <div className="flex items-center gap-2 text-base-content/70">
                <CalendarDays size={18} className="text-primary" />

                <span>
                  Joined{" "}
                  {new Date(creator.joinedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                  })}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.section>

      <section className="mt-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Products by {creator.name}</h2>

          <p className="mt-2 text-sm text-base-content/60">
            {pagination.total} published products
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <PublicProductCard
                key={product._id}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-base-300 bg-base-100 p-12 text-center">
            <Package size={40} className="mx-auto text-primary" />

            <p className="mt-4 font-semibold">No published products yet</p>
          </div>
        )}

        {pagination.totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => changePage(pagination.page - 1)}
              className="btn btn-outline btn-sm"
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <span className="text-sm">
              Page {pagination.page} of {pagination.totalPages}
            </span>

            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => changePage(pagination.page + 1)}
              className="btn btn-outline btn-sm"
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default CreatorProfile;
