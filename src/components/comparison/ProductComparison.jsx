"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { GitCompare, ArrowLeft, ArrowUpRight, Trash2 } from "lucide-react";

import toast from "react-hot-toast";

import {
  useCompareIds,
  removeCompareProduct,
  clearCompareProducts,
} from "@/lib/product-comparison";

import { publicApiFetch } from "@/lib/public-api-fetch";

import { formatFileSize } from "@/lib/product-upload";

import { formatProductPrice } from "@/components/products/PublicProductCard";

const comparisonRows = [
  {
    label: "Price",
    value: (product) => formatProductPrice(product.effectivePriceInPaisa),
  },
  {
    label: "Category",
    value: (product) => product.categoryName,
  },
  {
    label: "Creator",
    value: (product) => product.sellerName,
  },
  {
    label: "Customer rating",
    value: (product) =>
      product.totalReviews > 0
        ? `${Number(product.averageRating || 0).toFixed(1)} / 5`
        : "Not rated yet",
  },
  {
    label: "Total reviews",
    value: (product) => product.totalReviews || 0,
  },
  {
    label: "Total sales",
    value: (product) => product.totalSales || 0,
  },
  {
    label: "File type",
    value: (product) => product.fileType,
  },
  {
    label: "File size",
    value: (product) => formatFileSize(product.fileSize || 0),
  },
  {
    label: "Description",
    value: (product) => product.shortDescription,
  },
];

const ProductComparison = () => {
  const productIds = useCompareIds();

  const [response, setResponse] = useState(null);

  const [attempt, setAttempt] = useState(0);

  const selectionKey = productIds.join(",");

  const requestKey = `${selectionKey}:${attempt}`;

  useEffect(() => {
    if (!selectionKey) return;

    let ignore = false;

    const loadProducts = async () => {
      const ids = selectionKey.split(",");

      const entries = await Promise.all(
        ids.map(async (id) => {
          try {
            const data = await publicApiFetch(`/api/products/public/${id}`);

            if (!data.product || data.product._id !== id) {
              throw new Error("Invalid product response.");
            }

            return {
              id,
              product: data.product,
            };
          } catch (error) {
            return {
              id,
              product: null,

              error:
                error.status === 404
                  ? "Product is no longer available."
                  : "Unable to load this product.",
            };
          }
        }),
      );

      if (!ignore) {
        setResponse({
          key: requestKey,
          entries,
        });
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [selectionKey, requestKey]);

  const loading = productIds.length > 0 && response?.key !== requestKey;

  const entries = loading ? [] : response?.entries || [];

  const prices = entries
    .map((entry) => entry.product?.effectivePriceInPaisa)
    .filter(Number.isSafeInteger);

  const lowestPrice = prices.length >= 2 ? Math.min(...prices) : null;

  const handleRemove = (id) => {
    try {
      removeCompareProduct(id);

      toast.success("Product removed from comparison.");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleClear = () => {
    try {
      clearCompareProducts();

      toast.success("Comparison list cleared.");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/explore-products" className="btn btn-ghost btn-sm mb-6">
        <ArrowLeft size={17} />
        Back to explore
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Compare products
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Compare prices, ratings and file details to find the right digital
            product.
          </p>
        </div>

        {productIds.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="btn btn-outline"
          >
            <Trash2 size={17} />
            Clear comparison
          </button>
        )}
      </div>

      {productIds.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-base-300 bg-base-100 px-6 py-20 text-center">
          <span className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <GitCompare size={36} />
          </span>

          <h2 className="mt-5 text-xl font-bold">No products selected</h2>

          <p className="mt-3 text-sm text-base-content/60">
            Select up to three products from the marketplace to compare them
            here.
          </p>

          <Link href="/explore-products" className="btn btn-primary mt-6">
            Explore Products
            <ArrowUpRight size={18} />
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold">
              {productIds.length}/3 products selected
            </p>

            {productIds.length < 3 && (
              <Link
                href="/explore-products"
                className="btn btn-outline btn-primary btn-sm"
              >
                Add more products
              </Link>
            )}
          </div>

          {productIds.length === 1 && (
            <p className="mt-4 rounded-xl bg-violet-50 p-4 text-sm text-primary">
              Add another product to compare them side by side.
            </p>
          )}

          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <span
                role="status"
                aria-label="Loading comparison"
                className="loading loading-spinner loading-lg text-primary"
              />
            </div>
          ) : (
            <div
              role="region"
              aria-label="Product comparison table"
              tabIndex={0}
              className="mt-6 overflow-x-auto rounded-2xl border border-base-300 bg-base-100"
            >
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th scope="col" className="min-w-40">
                      Product details
                    </th>

                    {entries.map(({ id, product, error }) => (
                      <th
                        key={id}
                        scope="col"
                        className="min-w-56 whitespace-normal align-top"
                      >
                        {product ? (
                          <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={product.thumbnail}
                              alt={product.name}
                              className="mb-4 aspect-[3/2] w-full rounded-xl object-cover"
                            />

                            <p className="text-lg font-bold">{product.name}</p>

                            <Link
                              href={`/products/${id}`}
                              className="btn btn-outline btn-primary btn-sm mt-4 w-full"
                            >
                              View Details
                            </Link>
                          </>
                        ) : (
                          <div className="rounded-xl bg-base-200 p-5">
                            <p className="text-sm text-error">{error}</p>

                            <button
                              type="button"
                              onClick={() =>
                                setAttempt((previous) => previous + 1)
                              }
                              className="btn btn-outline btn-sm mt-3"
                            >
                              Try again
                            </button>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => handleRemove(id)}
                          className="btn btn-ghost btn-sm mt-2 w-full text-error"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="font-semibold">
                        {row.label}
                      </th>

                      {entries.map(({ id, product }) => {
                        const bestPrice =
                          row.label === "Price" &&
                          product &&
                          lowestPrice !== null &&
                          product.effectivePriceInPaisa === lowestPrice;

                        return (
                          <td
                            key={id}
                            className={`whitespace-normal ${
                              bestPrice ? "font-bold text-success" : ""
                            }`}
                          >
                            {product ? row.value(product) : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-4 text-xs text-base-content/60">
            Comparison selections are saved in this browser.
          </p>
        </>
      )}
    </section>
  );
};

export default ProductComparison;
