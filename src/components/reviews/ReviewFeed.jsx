"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import {
  Star,
  MessageSquare,
  ShieldCheck,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { publicApiFetch } from "@/lib/public-api-fetch";

import ReviewStars from "./ReviewStars";

const PAGE_SIZE = 8;

const formatReviewDate = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unavailable";
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const ReviewFeed = ({ mode = "public", productId }) => {
  const isPublic = mode === "public";

  const isBuyer = mode === "buyer";

  const endpoint = isPublic
    ? `/api/reviews/public/${encodeURIComponent(productId)}`
    : isBuyer
      ? "/api/reviews/buyer"
      : "/api/reviews/seller";

  const [reviews, setReviews] = useState([]);

  const [summary, setSummary] = useState(null);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 0,
    pageSize: PAGE_SIZE,
  });

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  const [confirmId, setConfirmId] = useState("");

  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    let ignore = false;

    const loadReviews = async () => {
      try {
        const request = isPublic ? publicApiFetch : apiFetch;

        const data = await request(
          `${endpoint}?page=${page}&pageSize=${PAGE_SIZE}`,
        );

        if (ignore) return;

        setReviews(data.reviews || []);

        setPagination(data.pagination);

        setSummary(data.summary || null);

        setError("");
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

    loadReviews();

    return () => {
      ignore = true;
    };
  }, [endpoint, page, isPublic, reload]);

  const handleDelete = async (reviewId) => {
    if (!isBuyer || deletingId) return;

    setDeletingId(reviewId);

    try {
      const data = await apiFetch(`/api/reviews/buyer/${reviewId}`, {
        method: "DELETE",
      });

      toast.success(data.message);

      setConfirmId("");

      setPage(1);

      setLoading(true);

      setReload((previous) => previous + 1);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeletingId("");
    }
  };

  const changePage = (nextPage) => {
    if (
      loading ||
      deletingId ||
      nextPage < 1 ||
      nextPage > pagination.totalPages
    ) {
      return;
    }

    setConfirmId("");

    setError("");

    setLoading(true);

    setPage(nextPage);
  };

  const heading = isBuyer ? "My Reviews" : "Customer Reviews";

  return (
    <section
      className={
        isPublic
          ? "mt-8 space-y-5 rounded-2xl border border-base-300 bg-base-100 p-6 sm:p-8"
          : "space-y-6"
      }
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2
            className={
              isPublic
                ? "text-xl font-bold"
                : "text-3xl font-extrabold tracking-tight"
            }
          >
            {heading}
          </h2>

          {!isPublic && (
            <p className="mt-2 text-sm text-base-content/60">
              {isBuyer
                ? "Manage your reviews of purchased products."
                : "Read feedback from verified buyers of your products."}
            </p>
          )}
        </div>

        {isBuyer && (
          <Link
            href="/dashboard/buyer/purchases"
            className="btn btn-outline btn-primary"
          >
            My Purchases
          </Link>
        )}
      </header>

      {loading ? (
        <div role="status" aria-label="Loading reviews" className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="skeleton h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <div className="py-10 text-center">
          <p role="alert" className="break-words text-sm text-error">
            {error}
          </p>

          <button
            type="button"
            className="btn btn-outline mt-4"
            onClick={() => {
              setError("");

              setLoading(true);

              setReload((previous) => previous + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          {isPublic && summary && (
            <div className="flex flex-wrap items-center gap-4 rounded-xl bg-base-200/60 p-5">
              <div className="flex items-center gap-2">
                <Star size={30} className="fill-amber-400 text-amber-400" />

                <span className="text-3xl font-extrabold">
                  {Number(summary.averageRating || 0).toFixed(1)}
                </span>

                <span className="text-sm text-base-content/50">/ 5</span>
              </div>

              <span className="text-sm text-base-content/60">
                Based on {summary.totalReviews} verified{" "}
                {summary.totalReviews === 1 ? "review" : "reviews"}
              </span>
            </div>
          )}

          {!isPublic && (
            <p className="text-sm font-semibold text-base-content/70">
              {pagination.total} {pagination.total === 1 ? "review" : "reviews"}
            </p>
          )}

          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-base-300 px-5 py-12 text-center">
              <MessageSquare size={32} className="mx-auto text-primary" />

              <h3 className="mt-4 text-lg font-bold">No reviews yet</h3>

              <p className="mt-2 text-sm text-base-content/60">
                {isBuyer
                  ? "You can review products from My Purchases."
                  : "Customer reviews will appear here."}
              </p>

              {isBuyer && (
                <Link
                  href="/dashboard/buyer/purchases"
                  className="btn btn-primary mt-5"
                >
                  View purchases
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <article
                  key={review._id}
                  className="rounded-2xl border border-base-300 bg-base-100 p-5"
                >
                  {!isPublic && (
                    <div className="mb-5 flex items-center gap-3 border-b border-base-300 pb-4">
                      {review.productThumbnail && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={review.productThumbnail}
                          alt={review.productName}
                          className="h-14 w-20 shrink-0 rounded-lg object-cover"
                        />
                      )}

                      <div className="min-w-0">
                        <h3 className="break-words font-bold">
                          {review.productName}
                        </h3>

                        {isBuyer && (
                          <p className="mt-1 text-xs text-base-content/60">
                            By {review.sellerName}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <ReviewStars rating={review.rating} />

                    <span className="text-xs text-base-content/50">
                      {formatReviewDate(review.createdAt)}
                    </span>
                  </div>

                  {!isBuyer && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{review.buyerName}</span>

                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">
                        <ShieldCheck size={13} />
                        Verified buyer
                      </span>
                    </div>
                  )}

                  <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7">
                    {review.comment}
                  </p>

                  {isBuyer && (
                    <div className="mt-5 border-t border-base-300 pt-4">
                      {confirmId === review._id ? (
                        <div className="space-y-3">
                          <p className="text-sm font-medium">
                            Delete this review? This will also update the
                            product's rating.
                          </p>

                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={Boolean(deletingId)}
                              onClick={() => handleDelete(review._id)}
                              className="btn btn-error btn-sm"
                            >
                              {deletingId === review._id ? (
                                <span className="loading loading-spinner loading-xs" />
                              ) : (
                                <Trash2 size={15} />
                              )}
                              Delete review
                            </button>

                            <button
                              type="button"
                              disabled={Boolean(deletingId)}
                              onClick={() => setConfirmId("")}
                              className="btn btn-ghost btn-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          <Link
                            href={`/dashboard/buyer/reviews/write/${review.orderId}/${review.productId}`}
                            className="btn btn-outline btn-primary btn-sm"
                          >
                            <Pencil size={15} />
                            Edit review
                          </Link>

                          <button
                            type="button"
                            disabled={Boolean(deletingId)}
                            onClick={() => setConfirmId(review._id)}
                            className="btn btn-outline btn-error btn-sm"
                          >
                            <Trash2 size={15} />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                type="button"
                disabled={pagination.page <= 1 || Boolean(deletingId)}
                onClick={() => changePage(pagination.page - 1)}
                className="btn btn-outline btn-sm"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  pagination.page >= pagination.totalPages ||
                  Boolean(deletingId)
                }
                onClick={() => changePage(pagination.page + 1)}
                className="btn btn-outline btn-sm"
              >
                Next
                <ChevronRight size={17} />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default ReviewFeed;
