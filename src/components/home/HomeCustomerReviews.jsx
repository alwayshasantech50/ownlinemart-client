"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import { Star, BadgeCheck, ArrowUpRight, MessageSquare } from "lucide-react";

const getInitials = (name) =>
  String(name || "Buyer")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "B";

const HomeCustomerReviews = ({ reviews = [] }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-base-200/50 py-16 sm:py-20">
      <div className="site-container">
        {/* Section heading */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            What our customers say.
          </h2>

          <p className="mt-3 text-sm leading-7 text-base-content/60 sm:text-base">
            Discover genuine experiences from customers who have purchased
            digital products on OwnlineMart.
          </p>
        </motion.div>

        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-12 text-center">
            <MessageSquare size={36} className="mx-auto text-primary" />

            <h3 className="mt-4 font-bold">No customer reviews yet</h3>

            <p className="mt-2 text-sm text-base-content/60">
              Customer reviews will appear here after verified purchases.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {reviews.map((review, index) => (
              <motion.article
                key={review.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                className="flex h-full min-w-0 flex-col rounded-2xl border border-base-300 bg-base-100 p-5 transition-shadow hover:shadow-lg sm:p-6"
              >
                {/* Reviewer */}

                <div className="flex items-center gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {getInitials(review.buyerName)}
                  </div>

                  <div className="min-w-0">
                    <h3 className="break-words font-bold">
                      {review.buyerName || "Verified buyer"}
                    </h3>

                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <BadgeCheck size={14} />
                      Verified purchase
                    </span>
                  </div>
                </div>

                {/* Rating */}

                <div
                  className="mt-5 flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      aria-hidden="true"
                      className={
                        star <= review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-base-content/20"
                      }
                    />
                  ))}

                  <span className="ml-2 text-xs font-semibold">
                    {review.rating}.0
                  </span>
                </div>

                {/* Customer comment */}

                <p className="mt-4 flex-1 whitespace-pre-wrap break-words text-sm leading-7 text-base-content/70">
                  {review.comment}
                </p>

                {/* Associated product */}

                <div className="mt-6 border-t border-base-300 pt-4">
                  <p className="text-xs text-base-content/50">
                    Purchased product
                  </p>

                  <Link
                    href={`/products/${encodeURIComponent(review.productId)}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                  >
                    <span className="break-words">{review.productName}</span>

                    <ArrowUpRight size={15} className="shrink-0" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeCustomerReviews;
