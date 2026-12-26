"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { ShoppingCart, Zap } from "lucide-react";

import toast from "react-hot-toast";

import {
  addBuyerCartItem,
  getCurrentBuyer,
  isLoginRequired,
  quoteBuyerCart,
} from "@/lib/buyer-cart";

const ProductPurchaseActions = ({ productId }) => {
  const router = useRouter();

  const [busy, setBusy] = useState("");

  const handlePurchase = async (action) => {
    if (busy) return;

    const productPath = `/products/${productId}`;

    const checkoutPath = `/checkout?product=${encodeURIComponent(productId)}`;

    setBusy(action);

    try {
      const buyer = await getCurrentBuyer();

      const quote = await quoteBuyerCart([productId]);

      if (quote.items.length !== 1) {
        throw new Error("This product is no longer available for purchase.");
      }

      if (action === "buy") {
        router.push(checkoutPath);

        return;
      }

      const added = addBuyerCartItem(buyer.id, productId);

      if (added) {
        toast.success("Product added to your cart!");
      } else {
        toast.success("This product is already in your cart.");
      }
    } catch (error) {
      if (isLoginRequired(error)) {
        const destination = action === "buy" ? checkoutPath : productPath;

        toast.error("Please log in to continue.");

        router.push(`/login?next=${encodeURIComponent(destination)}`);

        return;
      }

      toast.error(error.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div className="mt-6 space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={Boolean(busy)}
          onClick={() => handlePurchase("cart")}
          className="btn btn-outline btn-primary"
        >
          {busy === "cart" ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <ShoppingCart size={19} />
          )}
          Add to Cart
        </button>

        <button
          type="button"
          disabled={Boolean(busy)}
          onClick={() => handlePurchase("buy")}
          className="btn btn-primary"
        >
          {busy === "buy" ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <Zap size={19} />
          )}
          Buy Now
        </button>
      </div>

      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
      >
        <ShoppingCart size={16} />
        View shopping cart
      </Link>
    </div>
  );
};

export default ProductPurchaseActions;
