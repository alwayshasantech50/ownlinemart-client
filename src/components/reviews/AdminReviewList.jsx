"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  MessageSquare,
  Star,
  ShieldCheck,
  Trash2,
  ArrowUpRight,
} from "lucide-react";

import ReviewStars from "./ReviewStars";

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};

export const AdminReviewStatistics = ({ statistics }) => {
  const reduceMotion = useReducedMotion();

  const totalReviews = statistics?.totalReviews || 0;

  const averageRating = statistics?.averageRating || 0;

  const ratingCounts = statistics?.ratingCounts || [];

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="grid grid-cols-2 gap-4">
        {/* Total reviews */}

        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={reduceMotion ? undefined : { y: -4 }}
          className="rounded-2xl border border-base-300 bg-base-100 p-5 transition-shadow hover:shadow-md"
        >
          <span className="flex size-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
            <MessageSquare size={24} />
          </span>

          <p className="mt-5 text-3xl font-extrabold">
            {statistics ? totalReviews : "—"}
          </p>

          <p className="mt-2 text-sm text-base-content/60">Total reviews</p>
        </motion.article>

        {/* Average rating */}

        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 0.08,
          }}
          whileHover={reduceMotion ? undefined : { y: -4 }}
          className="rounded-2xl border border-base-300 bg-base-100 p-5 transition-shadow hover:shadow-md"
        >
          <span className="flex size-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <Star size={24} className="fill-amber-400" />
          </span>

          <p className="mt-5 text-3xl font-extrabold">
            {statistics ? Number(averageRating).toFixed(1) : "—"}

            <span className="ml-1 text-sm font-medium text-base-content/50">
              / 5
            </span>
          </p>

          <p className="mt-2 text-sm text-base-content/60">Average rating</p>
        </motion.article>
      </div>

      {/* Rating distribution */}

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: reduceMotion ? 0 : 0.16,
        }}
        className="rounded-2xl border border-base-300 bg-base-100 p-5"
      >
        <h2 className="text-lg font-bold">Rating distribution</h2>

        <div className="mt-5 space-y-4">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count =
              ratingCounts.find((item) => item.rating === rating)?.count || 0;

            const percentage = totalReviews ? (count / totalReviews) * 100 : 0;

            return (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex w-9 shrink-0 items-center gap-1">
                  <span className="text-sm font-semibold">{rating}</span>

                  <Star size={14} className="fill-amber-400 text-amber-400" />
                </div>

                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-base-200">
                  <motion.div
                    initial={reduceMotion ? false : { width: 0 }}
                    animate={{
                      width: `${percentage}%`,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.7,
                    }}
                    className="h-full rounded-full bg-primary"
                  />
                </div>

                <span className="w-8 text-right text-xs font-semibold text-base-content/60">
                  {statistics ? count : "—"}
                </span>
              </div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
};

export const AdminReviewList = ({ reviews = [], onModerate, saving }) => {
  const reduceMotion = useReducedMotion();

  if (reviews.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
        <MessageSquare size={40} className="mx-auto text-primary" />

        <h3 className="mt-4 text-lg font-bold">No reviews found</h3>

        <p className="mt-2 text-sm text-base-content/60">
          Try another search or rating filter.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review, index) => {
        const validProductId =
          typeof review.productId === "string" &&
          /^[a-fA-F0-9]{24}$/.test(review.productId);

        return (
          <motion.article
            key={review._id}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
              delay: reduceMotion ? 0 : index * 0.04,
            }}
            className="rounded-2xl border border-base-300 bg-base-100 p-5 transition-shadow hover:shadow-md sm:p-6"
          >
            {/* Product information */}

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-base-300 pb-4">
              <div className="flex min-w-0 items-center gap-3">
                {review.productThumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={review.productThumbnail}
                    alt={review.productName || "Product"}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-14 w-20 shrink-0 rounded-lg object-cover"
                  />
                )}

                <div className="min-w-0">
                  <h3 className="break-words font-bold">
                    {review.productName || "Unavailable product"}
                  </h3>

                  <p className="mt-1 text-xs text-base-content/60">
                    By {review.sellerName || "Seller"}
                  </p>
                </div>
              </div>

              {validProductId && (
                <Link
                  href={`/products/${review.productId}`}
                  prefetch={false}
                  className="btn btn-ghost btn-sm text-primary"
                >
                  View product
                  <ArrowUpRight size={15} />
                </Link>
              )}
            </div>

            {/* Reviewer information */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">
                  {review.buyerName || "Verified buyer"}
                </p>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  <ShieldCheck size={13} />
                  Verified buyer
                </span>
              </div>

              <span className="text-xs text-base-content/50">
                {formatDate(review.createdAt)}
              </span>
            </div>

            {/* Rating and review */}

            <div className="mt-3 flex items-center gap-2">
              <ReviewStars rating={review.rating} />

              <span className="text-sm font-semibold">{review.rating}/5</span>
            </div>

            <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7">
              {review.comment}
            </p>

            {review.updatedAt && review.updatedAt !== review.createdAt && (
              <p className="mt-3 text-xs text-base-content/50">
                Last updated: {formatDate(review.updatedAt)}
              </p>
            )}

            {/* Moderation action */}

            <div className="mt-5 flex justify-end border-t border-base-300 pt-4">
              <button
                type="button"
                disabled={saving}
                onClick={() => onModerate(review)}
                className="btn btn-outline btn-error btn-sm rounded-lg"
              >
                <Trash2 size={15} />
                Moderate review
              </button>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
};
