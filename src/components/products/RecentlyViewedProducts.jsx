"use client";

import { useEffect, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import { History, Trash2, RefreshCw } from "lucide-react";

import toast from "react-hot-toast";

import {
  useRecentlyViewedIds,
  clearRecentlyViewedProducts,
} from "@/lib/recently-viewed";

import { publicApiFetch } from "@/lib/public-api-fetch";

import PublicProductCard from "./PublicProductCard";

const RecentlyViewedProducts = ({
  excludeProductId = null,
  className = "",
}) => {
  const reduceMotion = useReducedMotion();

  const viewedIds = useRecentlyViewedIds();

  const [response, setResponse] = useState(null);

  const [attempt, setAttempt] = useState(0);

  const productIds = viewedIds.filter((id) => id !== excludeProductId);

  const selectionKey = productIds.join(",");

  const requestKey = `${selectionKey}:${attempt}`;

  useEffect(() => {
    if (!selectionKey) return;

    let ignore = false;

    const loadProducts = async () => {
      const ids = selectionKey.split(",");

      const results = await Promise.all(
        ids.map(async (id) => {
          try {
            const data = await publicApiFetch(`/api/products/public/${id}`);

            if (!data.product || data.product._id !== id) {
              return null;
            }

            return data.product;
          } catch {
            return null;
          }
        }),
      );

      if (!ignore) {
        setResponse({
          key: requestKey,

          products: results.filter(Boolean),

          unavailableCount: results.filter((item) => !item).length,
        });
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [selectionKey, requestKey]);

  const loading = response?.key !== requestKey;

  const products = loading ? [] : response?.products || [];

  const unavailableCount = loading ? 0 : response?.unavailableCount || 0;

  const handleClear = () => {
    try {
      clearRecentlyViewedProducts();

      toast.success("Browsing history cleared.");
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (productIds.length === 0) {
    return null;
  }

  return (
    <section className={className}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <History size={23} />
            </span>

            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Recently viewed
            </h2>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Revisit digital products you previously explored on this browser.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="btn btn-ghost btn-sm text-slate-500 hover:text-error"
        >
          <Trash2 size={16} />
          Clear history
        </button>
      </div>

      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productIds.map((id) => (
            <div
              key={id}
              className="overflow-hidden rounded-2xl border border-base-300 bg-base-100"
            >
              <div className="skeleton aspect-[3/2] w-full rounded-none" />

              <div className="space-y-3 p-5">
                <div className="skeleton h-4 w-1/2" />

                <div className="skeleton h-6 w-full" />

                <div className="skeleton h-5 w-1/3" />

                <div className="skeleton h-10 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {products.length > 0 && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 16,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,

                    delay: reduceMotion ? 0 : index * 0.05,
                  }}
                  className="h-full"
                >
                  <PublicProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}

          {unavailableCount > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-base-300 bg-base-100 p-4">
              <p className="text-sm text-base-content/60">
                Some previously viewed products could not be loaded or are no
                longer available.
              </p>

              <button
                type="button"
                onClick={() => setAttempt((previous) => previous + 1)}
                className="btn btn-ghost btn-sm"
              >
                <RefreshCw size={16} />
                Try again
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default RecentlyViewedProducts;
