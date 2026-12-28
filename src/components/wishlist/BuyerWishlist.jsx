"use client";

import { useEffect } from "react";

import Link from "next/link";

import {
  Heart,
  RefreshCw,
  Trash2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

import toast from "react-hot-toast";

import { useWishlist } from "@/components/providers/WishlistProvider";

import PublicProductCard from "@/components/products/PublicProductCard";

const BuyerWishlist = () => {
  const {
    status,
    productIds,
    products,
    unavailableIds,
    pendingId,
    error,
    setSaved,
    refresh,
  } = useWishlist();

  useEffect(() => {
    refresh();
  }, [refresh]);

  const removeUnavailable = async (productId) => {
    try {
      const result = await setSaved(productId, false);

      if (result === false) {
        toast.success("Product removed from your wishlist.");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (status === "loading") {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <span
          role="status"
          aria-label="Loading wishlist"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (status === "guest") {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <p>Please sign in to view your wishlist.</p>

        <Link
          href="/login?next=%2Fdashboard%2Fbuyer%2Fwishlist"
          className="btn btn-primary mt-5"
        >
          Sign in
        </Link>
      </div>
    );
  }

  if (status === "error" || status === "forbidden") {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <AlertCircle size={36} className="mx-auto text-error" />

        <p className="mt-4 text-sm text-error">
          {error || "Wishlist unavailable."}
        </p>

        <button
          type="button"
          onClick={refresh}
          className="btn btn-primary mt-5"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <section>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">My Wishlist</h1>

          <p className="mt-2 text-sm leading-6 text-base-content/60">
            Keep your favorite digital products together and revisit them
            whenever you want.
          </p>
        </div>

        <Link href="/explore-products" className="btn btn-primary">
          Explore Products
          <ArrowUpRight size={18} />
        </Link>
      </div>

      <div className="mt-7 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-base-content/70">
          {productIds.length} saved product(s)
        </p>

        <button
          type="button"
          disabled={Boolean(pendingId)}
          onClick={refresh}
          className="btn btn-ghost btn-sm"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {productIds.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
          <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-rose-50 text-rose-500">
            <Heart size={36} />
          </span>

          <h2 className="mt-5 text-xl font-bold">Your wishlist is empty</h2>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-base-content/60">
            Save products you love by clicking the heart icon while exploring
            the marketplace.
          </p>

          <Link href="/explore-products" className="btn btn-primary mt-6">
            Discover Products
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
            {products.map((product) => (
              <PublicProductCard key={product._id} product={product} />
            ))}
          </div>

          {unavailableIds.length > 0 && (
            <section className="mt-8 rounded-2xl border border-base-300 bg-base-100 p-5">
              <h2 className="font-bold">Unavailable products</h2>

              <p className="mt-2 text-sm text-base-content/60">
                These saved products are no longer available in the marketplace.
              </p>

              <div className="mt-4 space-y-3">
                {unavailableIds.map((id) => (
                  <div
                    key={id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-base-200 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold">
                        Unavailable product
                      </p>

                      <p className="mt-1 text-xs text-base-content/60">
                        Reference: {id.slice(-8)}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={Boolean(pendingId)}
                      onClick={() => removeUnavailable(id)}
                      className="btn btn-ghost btn-sm text-error"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </section>
  );
};

export default BuyerWishlist;
