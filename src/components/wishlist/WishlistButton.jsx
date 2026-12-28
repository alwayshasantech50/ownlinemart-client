"use client";

import Link from "next/link";

import { Heart, RefreshCw } from "lucide-react";

import toast from "react-hot-toast";

import { useWishlist } from "@/components/providers/WishlistProvider";

const WishlistButton = ({ productId }) => {
  const { status, productIds, pendingId, setSaved, refresh } = useWishlist();

  const saved = productIds.includes(productId);

  const busy = pendingId === productId;

  const buttonClass =
    "btn btn-circle btn-sm border-base-300 bg-base-100 shadow-sm transition-all duration-200 hover:border-rose-300 hover:bg-rose-50 active:scale-95 motion-reduce:transform-none";

  const handleWishlist = async () => {
    try {
      const result = await setSaved(productId, !saved);

      if (result === null) return;

      toast.success(
        result ? "Added to your wishlist." : "Removed from your wishlist.",
      );
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (status === "forbidden") {
    return null;
  }

  if (status === "guest") {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(`/products/${productId}`)}`}
        aria-label="Sign in to save product"
        title="Sign in to save product"
        className={buttonClass}
      >
        <Heart size={18} className="text-slate-600" />
      </Link>
    );
  }

  if (status === "error") {
    return (
      <button
        type="button"
        onClick={refresh}
        aria-label="Retry loading wishlist"
        title="Retry loading wishlist"
        className={buttonClass}
      >
        <RefreshCw size={17} />
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={status === "loading" || Boolean(pendingId)}
      onClick={handleWishlist}
      aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      title={saved ? "Remove from wishlist" : "Add to wishlist"}
      className={`${buttonClass} ${
        saved
          ? "border-rose-200 bg-rose-50 text-rose-600"
          : "text-slate-600 hover:text-rose-600"
      }`}
    >
      {busy ? (
        <span className="loading loading-spinner loading-xs" />
      ) : (
        <Heart size={18} className={saved ? "fill-current" : ""} />
      )}
    </button>
  );
};

export default WishlistButton;
