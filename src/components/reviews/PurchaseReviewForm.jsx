"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { ArrowLeft, Star, ShieldCheck, Send } from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

const ratingLabels = [
  "Select a rating",
  "Very poor",
  "Poor",
  "Average",
  "Good",
  "Excellent",
];

const PurchaseReviewForm = ({ orderId, productId }) => {
  const router = useRouter();

  const [product, setProduct] = useState(null);

  const [review, setReview] = useState(null);

  const [rating, setRating] = useState(0);

  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  const validIds =
    typeof orderId === "string" &&
    /^[a-fA-F0-9]{24}$/.test(orderId) &&
    typeof productId === "string" &&
    /^[a-fA-F0-9]{24}$/.test(productId);

  const endpoint = `/api/reviews/buyer/purchases/${orderId}/${productId}`;

  useEffect(() => {
    if (!validIds) return;

    let ignore = false;

    const loadReview = async () => {
      try {
        const data = await apiFetch(endpoint);

        if (ignore) return;

        setProduct(data.product);

        setReview(data.review || null);

        setRating(data.review?.rating || 0);

        setComment(data.review?.comment || "");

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

    loadReview();

    return () => {
      ignore = true;
    };
  }, [endpoint, validIds, reload]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving) return;

    if (rating < 1 || rating > 5) {
      toast.error("Please select a star rating.");

      return;
    }

    if (comment.trim().length < 10 || comment.trim().length > 1000) {
      toast.error("Your review must contain 10 to 1000 characters.");

      return;
    }

    setSaving(true);

    try {
      const data = await apiFetch(endpoint, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          rating,

          comment: comment.trim(),
        }),
      });

      toast.success(data.message);

      router.push("/dashboard/buyer/reviews");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (!validIds || error) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <h1 className="text-xl font-bold">Review unavailable</h1>

        <p className="mt-3 break-words text-sm text-base-content/60">
          {error || "Invalid purchase information."}
        </p>

        {validIds && (
          <button
            type="button"
            onClick={() => {
              setError("");

              setLoading(true);

              setReload((previous) => previous + 1);
            }}
            className="btn btn-outline mt-5"
          >
            Try again
          </button>
        )}

        <div className="mt-4">
          <Link href="/dashboard/buyer/purchases" className="btn btn-primary">
            Back to My Purchases
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span
          role="status"
          aria-label="Loading review"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (!product) return null;

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <Link href="/dashboard/buyer/purchases" className="btn btn-ghost btn-sm">
        <ArrowLeft size={17} />
        Back to purchases
      </Link>

      <header>
        <h1 className="text-3xl font-extrabold">
          {review ? "Edit review" : "Write a review"}
        </h1>

        <p className="mt-2 text-sm text-base-content/60">
          Share your experience with this digital product.
        </p>
      </header>

      <div className="flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-4">
        {product.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.thumbnail}
            alt={product.name}
            className="h-20 w-28 shrink-0 rounded-xl object-cover"
          />
        )}

        <div className="min-w-0">
          <h2 className="break-words font-bold">{product.name}</h2>

          <p className="mt-1 text-sm text-base-content/60">
            By {product.sellerName}
          </p>

          <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
            <ShieldCheck size={15} />
            Verified purchase
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-base-300 bg-base-100 p-6 sm:p-8"
      >
        <fieldset>
          <legend className="font-bold">Your rating</legend>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                disabled={saving}
                aria-label={`Rate ${star} out of 5`}
                aria-pressed={rating === star}
                onClick={() => setRating(star)}
                className="rounded-lg p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Star
                  size={35}
                  className={
                    star <= rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-base-content/25"
                  }
                />
              </button>
            ))}
          </div>

          <p
            aria-live="polite"
            className="mt-3 text-sm font-medium text-base-content/70"
          >
            {ratingLabels[rating]}
          </p>
        </fieldset>

        <div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="review-comment" className="font-bold">
              Your review
            </label>

            <span className="text-xs text-base-content/50">
              {comment.length}/1000
            </span>
          </div>

          <textarea
            id="review-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            minLength={10}
            maxLength={1000}
            required
            disabled={saving}
            placeholder="What was your experience with the product?"
            className="textarea textarea-bordered mt-3 min-h-40 w-full"
          />

          <p className="mt-2 text-xs text-base-content/60">
            Minimum 10 characters. Your display name will appear with your
            public review.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving || rating === 0 || comment.trim().length < 10}
          className="btn btn-primary w-full"
        >
          {saving ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <Send size={18} />
          )}

          {saving ? "Saving..." : review ? "Update review" : "Submit review"}
        </button>
      </form>
    </section>
  );
};

export default PurchaseReviewForm;
