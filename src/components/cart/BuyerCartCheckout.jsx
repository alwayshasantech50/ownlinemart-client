"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  ShoppingCart,
  Trash2,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  formatCartPrice,
  getBuyerCart,
  getCurrentBuyer,
  isLoginRequired,
  quoteBuyerCart,
  removeBuyerCartItems,
} from "@/lib/buyer-cart";

import SSLCheckoutForm from "./SSLCheckoutForm";

import ActiveCheckoutNotice from "./ActiveCheckoutNotice";

const OrderSummary = ({ summary, isCheckout, canContinue }) => {
  return (
    <aside className="h-fit rounded-2xl border border-base-300 bg-base-100 p-6 lg:sticky lg:top-24">
      <h2 className="text-xl font-bold">Order summary</h2>

      <div className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-base-content/60">Total products</span>

          <span className="font-medium">{summary.totalItems}</span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-base-content/60">Subtotal</span>

          <span className="font-medium">
            {formatCartPrice(summary.subtotalInPaisa)}
          </span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-base-content/60">Applicable discount</span>

          <span className="font-medium text-emerald-600">
            -{formatCartPrice(summary.discountInPaisa)}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-base-300 pt-5">
        <span className="font-semibold">Final amount</span>

        <span className="text-2xl font-extrabold text-primary">
          {formatCartPrice(summary.totalInPaisa)}
        </span>
      </div>

      {!isCheckout && canContinue && (
        <Link href="/checkout" className="btn btn-primary mt-6 w-full">
          Proceed to checkout
          <ArrowRight size={18} />
        </Link>
      )}

      <div className="mt-5 flex items-center gap-2 text-xs text-base-content/60">
        <LockKeyhole size={16} className="shrink-0" />

        <span>Prices are verified by the server.</span>
      </div>
    </aside>
  );
};

const BuyerCartCheckout = ({ mode = "cart", directProductId = null }) => {
  const router = useRouter();

  const isCheckout = mode === "checkout";

  const isDirect = isCheckout && directProductId !== null;

  const returnPath = isCheckout
    ? isDirect
      ? `/checkout?product=${encodeURIComponent(directProductId)}`
      : "/checkout"
    : "/cart";

  const [reload, setReload] = useState(0);

  const [state, setState] = useState({
    loading: true,
    error: "",
    buyerId: null,
    quote: null,
  });

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const buyer = await getCurrentBuyer();

        const productIds = isDirect
          ? [directProductId]
          : getBuyerCart(buyer.id);

        const quote = await quoteBuyerCart(productIds);

        if (!ignore) {
          setState({
            loading: false,
            error: "",
            buyerId: buyer.id,
            quote,
          });
        }
      } catch (error) {
        if (ignore) return;

        if (isLoginRequired(error)) {
          router.replace(`/login?next=${encodeURIComponent(returnPath)}`);

          return;
        }

        setState({
          loading: false,
          error: error.message,
          buyerId: null,
          quote: null,
        });
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [directProductId, isDirect, reload, returnPath, router]);

  const refresh = () => {
    setState((previous) => ({
      ...previous,
      loading: true,
      error: "",
    }));

    setReload((previous) => previous + 1);
  };

  const handleRemove = (productIds) => {
    if (!state.buyerId || isCheckout) return;

    try {
      removeBuyerCartItems(state.buyerId, productIds);

      toast.success("Cart updated.");

      refresh();
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (state.loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span
          role="status"
          aria-label="Loading shopping cart"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p role="alert" className="text-error">
          {state.error}
        </p>

        <button
          type="button"
          onClick={refresh}
          className="btn btn-primary mt-5"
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

  if (!state.quote) return null;

  const { items, unavailableIds, summary } = state.quote;

  const canContinue = items.length > 0 && unavailableIds.length === 0;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href={isCheckout && !isDirect ? "/cart" : "/explore-products"}
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
      >
        <ArrowLeft size={18} />

        {isCheckout && !isDirect
          ? "Back to shopping cart"
          : "Continue exploring"}
      </Link>

      <header className="mb-8 mt-6">
        <h1 className="text-3xl font-extrabold tracking-tight">
          {isCheckout ? "Checkout" : "Shopping cart"}
        </h1>

        <p className="mt-2 text-sm text-base-content/60">
          {isCheckout
            ? "Review your products and final amount."
            : `${items.length} product(s) available in your cart.`}
        </p>
      </header>

      <ActiveCheckoutNotice />

      {unavailableIds.length > 0 && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <p className="font-semibold">
            {unavailableIds.length} product(s) are no longer available.
          </p>

          <p className="mt-1">Remove unavailable products before continuing.</p>

          {!isCheckout && (
            <button
              type="button"
              onClick={() => handleRemove(unavailableIds)}
              className="btn btn-outline btn-sm mt-4"
            >
              Remove unavailable products
            </button>
          )}

          {isCheckout && !isDirect && (
            <Link href="/cart" className="btn btn-outline btn-sm mt-4">
              Return to cart
            </Link>
          )}
        </div>
      )}

      {items.length === 0 && unavailableIds.length === 0 ? (
        <div className="rounded-3xl border border-base-300 bg-base-100 p-12 text-center">
          <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-violet-100 text-primary">
            <ShoppingCart size={38} />
          </div>

          <h2 className="mt-6 text-xl font-bold">No products in your cart</h2>

          <p className="mt-2 text-sm text-base-content/60">
            Explore digital products from independent creators.
          </p>

          <Link href="/explore-products" className="btn btn-primary mt-6">
            Explore products
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="space-y-4">
            {items.map((product) => (
              <article
                key={product.productId}
                className="flex flex-col gap-5 rounded-2xl border border-base-300 bg-base-100 p-5 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/products/${product.productId}`}
                  className="shrink-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="aspect-video w-full rounded-xl object-cover sm:w-36"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-primary">
                    {product.categoryName}
                  </p>

                  <Link
                    href={`/products/${product.productId}`}
                    className="mt-1 block font-bold hover:text-primary"
                  >
                    {product.name}
                  </Link>

                  <p className="mt-2 text-xs text-base-content/60">
                    By {product.sellerName}
                  </p>

                  <span className="badge badge-outline badge-sm mt-3">
                    {product.fileType}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                  <div>
                    <p className="text-lg font-bold text-primary">
                      {formatCartPrice(product.effectivePriceInPaisa)}
                    </p>

                    {product.discountInPaisa > 0 && (
                      <p className="text-xs text-base-content/50 line-through">
                        {formatCartPrice(product.priceInPaisa)}
                      </p>
                    )}
                  </div>

                  {!isCheckout && (
                    <button
                      type="button"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => handleRemove([product.productId])}
                      className="btn btn-ghost btn-sm text-error"
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>
                  )}
                </div>
              </article>
            ))}

            {isCheckout && canContinue && (
              <SSLCheckoutForm
                items={items}
                summary={summary}
                onRefresh={refresh}
              />
            )}
          </section>

          <OrderSummary
            summary={summary}
            isCheckout={isCheckout}
            canContinue={canContinue}
          />
        </div>
      )}
    </main>
  );
};

export default BuyerCartCheckout;
