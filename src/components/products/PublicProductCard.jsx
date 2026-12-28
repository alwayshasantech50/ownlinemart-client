"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import { ArrowUpRight, Star } from "lucide-react";

import WishlistButton from "@/components/wishlist/WishlistButton";

import CompareButton from "@/components/comparison/CompareButton";

export const formatProductPrice = (paisa) =>
  `৳${(Number(paisa || 0) / 100).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

const PublicProductCard = ({ product }) => {
  const reduceMotion = useReducedMotion();

  const hasDiscount = product.discountPriceInPaisa != null;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.priceInPaisa - product.effectivePriceInPaisa) /
          product.priceInPaisa) *
          100,
      )
    : 0;

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-base-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.thumbnail}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
          <CompareButton productId={product._id} compact />

          <WishlistButton productId={product._id} />
        </div>
        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
            {discountPercentage}% off
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-primary">
          {product.categoryName}
        </p>

        <h3 className="mt-2 line-clamp-2 min-h-12 text-lg font-bold leading-6">
          {product.name}
        </h3>

        <p className="mt-2 truncate text-sm text-slate-500">
          By {product.sellerName}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-sm">
            <Star size={16} className="fill-amber-400 text-amber-400" />

            <span className="font-semibold">
              {Number(product.averageRating || 0).toFixed(1)}
            </span>

            <span className="text-xs text-slate-500">
              ({product.totalReviews || 0})
            </span>
          </div>

          <span className="rounded-md bg-base-200 px-2 py-1 text-xs font-medium">
            {product.fileType}
          </span>
        </div>

        <div className="mt-auto pt-5">
          <div className="mb-4 flex flex-wrap items-end gap-2">
            <span className="text-xl font-extrabold text-primary">
              {formatProductPrice(product.effectivePriceInPaisa)}
            </span>

            {hasDiscount && (
              <span className="pb-0.5 text-xs text-slate-500 line-through">
                {formatProductPrice(product.priceInPaisa)}
              </span>
            )}
          </div>

          <Link
            href={`/products/${product._id}`}
            className="btn btn-outline btn-primary w-full"
          >
            View Details
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default PublicProductCard;
