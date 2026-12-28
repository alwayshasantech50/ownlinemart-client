"use client";

import { useEffect, useState, useRef } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  Search,
  RefreshCw,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Trash2,
} from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { authClient } from "@/lib/auth-client";

import { AdminReviewStatistics, AdminReviewList } from "./AdminReviewList";

const PAGE_SIZE = 8;

const initialFilters = {
  search: "",
  rating: "",
};

const moderationReasons = [
  {
    value: "spam",
    label: "Spam or promotional content",
  },
  {
    value: "abusive_content",
    label: "Abusive or inappropriate content",
  },
  {
    value: "irrelevant_content",
    label: "Irrelevant content",
  },
  {
    value: "policy_violation",
    label: "Marketplace policy violation",
  },
  {
    value: "other",
    label: "Other moderation reason",
  },
];

const AdminReviews = () => {
  const reduceMotion = useReducedMotion();

  const { data: session, isPending: sessionPending } = authClient.useSession();

  const account = session?.user;

  const administratorId =
    !sessionPending &&
    account?.role === "admin" &&
    account?.accountStatus === "active"
      ? account.id
      : null;

  const [draft, setDraft] = useState(initialFilters);

  const [query, setQuery] = useState({
    ...initialFilters,
    page: 1,
  });

  const [response, setResponse] = useState(null);

  const [reload, setReload] = useState(0);

  const [selection, setSelection] = useState(null);

  const [pending, setPending] = useState(null);

  const mutationRef = useRef(null);

  const dialogRef = useRef(null);

  const queryString = new URLSearchParams({
    search: query.search,
    rating: query.rating,
    page: String(query.page),
    pageSize: String(PAGE_SIZE),
  }).toString();

  const requestKey = `${administratorId}:${queryString}:${reload}`;

  const loading =
    sessionPending ||
    (Boolean(administratorId) && response?.key !== requestKey);

  const data = administratorId && !loading ? response?.data : null;

  const error = administratorId && !loading ? response?.error : "";

  const pagination = data?.pagination;

  const selected =
    selection?.administratorId === administratorId ? selection : null;

  const selectedReview = selected?.review;

  const saving =
    Boolean(pending) && pending.administratorId === administratorId;

  // Load marketplace reviews.

  useEffect(() => {
    if (!administratorId) return;

    const controller = new AbortController();

    const loadReviews = async () => {
      try {
        const result = await apiFetch(`/api/reviews/admin?${queryString}`, {
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        if (
          result?.success !== true ||
          !Array.isArray(result.reviews) ||
          !result.statistics ||
          !Array.isArray(result.statistics.ratingCounts) ||
          !result.pagination
        ) {
          throw new Error("Invalid administrator review response.");
        }

        setResponse({
          key: requestKey,

          data: result,

          error: "",
        });
      } catch (error) {
        if (controller.signal.aborted) return;

        setResponse({
          key: requestKey,

          data: null,

          error: error.message,
        });
      }
    };

    loadReviews();

    return () => controller.abort();
  }, [administratorId, queryString, requestKey]);

  // Cancel an ongoing request when
  // the administrator account changes.

  useEffect(() => {
    return () => {
      const operation = mutationRef.current;

      if (operation?.administratorId === administratorId) {
        operation.controller.abort();

        mutationRef.current = null;
      }
    };
  }, [administratorId]);

  // Manage the confirmation dialog.

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedReview && !dialog.open) {
      dialog.showModal();
    }

    if (!selectedReview && dialog.open) {
      dialog.close();
    }
  }, [selectedReview]);

  const handleFilters = (event) => {
    event.preventDefault();

    setQuery({
      search: draft.search.trim(),
      rating: draft.rating,
      page: 1,
    });
  };

  const clearFilters = () => {
    setDraft(initialFilters);

    setQuery({
      ...initialFilters,
      page: 1,
    });
  };

  const refreshReviews = () => {
    setReload((previous) => previous + 1);
  };

  const changePage = (page) => {
    if (loading || !pagination || page < 1 || page > pagination.totalPages) {
      return;
    }

    setQuery((previous) => ({
      ...previous,
      page,
    }));
  };

  const requestModeration = (review) => {
    if (
      !administratorId ||
      mutationRef.current ||
      typeof review._id !== "string" ||
      !/^[a-fA-F0-9]{24}$/.test(review._id)
    ) {
      return;
    }

    setSelection({
      administratorId,

      review,

      reason: "",
    });
  };

  const confirmModeration = async () => {
    if (!selectedReview || !administratorId || mutationRef.current) {
      return;
    }

    const reason = selected?.reason;

    if (!moderationReasons.some((item) => item.value === reason)) {
      toast.error("Please select a moderation reason.");

      return;
    }

    const controller = new AbortController();

    const operation = {
      administratorId,
      controller,
    };

    mutationRef.current = operation;

    setPending(operation);

    try {
      const result = await apiFetch(
        `/api/reviews/admin/${encodeURIComponent(selectedReview._id)}/remove`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            reason,
          }),

          signal: controller.signal,
        },
      );

      if (controller.signal.aborted) return;

      if (
        result?.success !== true ||
        result.reviewId !== selectedReview._id ||
        result.reason !== reason
      ) {
        throw new Error("Unable to verify review removal.");
      }

      toast.success(result.message || "Review removed successfully.");

      setSelection(null);

      refreshReviews();
    } catch (error) {
      if (controller.signal.aborted) return;

      toast.error(error.message || "Unable to confirm review removal.");

      setSelection(null);

      // Verify the stored review list before retrying.

      refreshReviews();
    } finally {
      if (mutationRef.current === operation) {
        mutationRef.current = null;
      }

      setPending((previous) => (previous === operation ? null : previous));
    }
  };

  if (sessionPending) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <span
          role="status"
          aria-label="Loading administrator session"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (!administratorId) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <AlertTriangle size={36} className="mx-auto text-warning" />

        <h1 className="mt-4 text-xl font-bold">
          Administrator access required
        </h1>

        <p className="mt-2 text-sm text-base-content/60">
          This page is available only to active administrators.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Dashboard heading */}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Customer Reviews
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            Monitor and moderate marketplace customer feedback.
          </p>
        </div>

        <button
          type="button"
          onClick={refreshReviews}
          disabled={loading || saving}
          className="btn btn-outline btn-primary rounded-xl"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </motion.div>

      {/* Marketplace statistics */}

      <AdminReviewStatistics statistics={data?.statistics} />

      {/* Search and filters */}

      <motion.form
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleFilters}
        className="rounded-2xl border border-base-300 bg-base-100 p-5"
      >
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal size={19} className="text-primary" />

          <h2 className="font-bold">Search and filters</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold">Search reviews</span>

            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
              />

              <input
                type="search"
                value={draft.search}
                maxLength={100}
                onChange={(event) =>
                  setDraft((previous) => ({
                    ...previous,
                    search: event.target.value,
                  }))
                }
                placeholder="Search buyer, seller, product or comment..."
                className="input w-full rounded-xl pl-10"
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold">Rating</span>

            <select
              value={draft.rating}
              onChange={(event) =>
                setDraft((previous) => ({
                  ...previous,
                  rating: event.target.value,
                }))
              }
              className="select w-full rounded-xl"
            >
              <option value="">All ratings</option>

              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating} value={rating}>
                  {rating} {rating === 1 ? "star" : "stars"}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={clearFilters}
            className="btn btn-ghost rounded-xl"
          >
            Clear filters
          </button>

          <button type="submit" className="btn btn-primary rounded-xl">
            Apply filters
          </button>
        </div>
      </motion.form>

      {/* Loading, error and review listing */}

      {loading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-base-300 bg-base-100">
          <span
            role="status"
            aria-label="Loading marketplace reviews"
            className="loading loading-spinner loading-lg text-primary"
          />
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
          <AlertTriangle size={32} className="mx-auto text-error" />

          <p role="alert" className="mt-3 text-sm text-error">
            {error}
          </p>

          <button
            type="button"
            onClick={refreshReviews}
            className="btn btn-outline btn-primary mt-5"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm font-semibold text-base-content/60">
            {pagination?.total || 0} review(s) found
          </p>

          <AdminReviewList
            reviews={data?.reviews || []}
            onModerate={requestModeration}
            saving={saving}
          />

          {/* Pagination */}

          {pagination?.totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() => changePage(pagination.page - 1)}
                className="btn btn-outline btn-sm"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm font-medium">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={pagination.page >= pagination.totalPages}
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

      {/* Review moderation confirmation dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby="moderation-title"
        aria-describedby="moderation-description"
        className="modal"
        onClose={() => setSelection(null)}
        onCancel={(event) => {
          if (saving) {
            event.preventDefault();
          }
        }}
      >
        <div className="modal-box max-w-lg rounded-3xl p-6 sm:p-8">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-100 text-red-600">
            <Trash2 size={29} />
          </div>

          <h2
            id="moderation-title"
            className="mt-5 text-center text-xl font-extrabold"
          >
            Moderate customer review
          </h2>

          <p
            id="moderation-description"
            className="mt-3 text-center text-sm leading-7 text-base-content/70"
          >
            Select a moderation reason before permanently removing this review.
          </p>

          {selectedReview && (
            <div className="mt-5 rounded-xl bg-base-200 p-4">
              <p className="break-words font-bold">
                {selectedReview.productName}
              </p>

              <p className="mt-1 text-xs text-base-content/60">
                Review by {selectedReview.buyerName}
              </p>

              <p className="mt-3 max-h-32 overflow-y-auto whitespace-pre-wrap break-words text-sm leading-6">
                {selectedReview.comment}
              </p>
            </div>
          )}

          <label className="mt-5 block space-y-2">
            <span className="text-sm font-semibold">Moderation reason</span>

            <select
              value={selected?.reason || ""}
              disabled={saving}
              onChange={(event) =>
                setSelection((previous) =>
                  previous
                    ? {
                        ...previous,
                        reason: event.target.value,
                      }
                    : previous,
                )
              }
              className="select w-full rounded-xl"
            >
              <option value="" disabled>
                Select a reason
              </option>

              {moderationReasons.map((reason) => (
                <option key={reason.value} value={reason.value}>
                  {reason.label}
                </option>
              ))}
            </select>
          </label>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertTriangle size={19} className="shrink-0" />

            <p className="text-xs leading-6">
              This action cannot be undone. The product rating will be
              recalculated and the moderation action will be recorded.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={() => setSelection(null)}
              className="btn btn-outline rounded-xl"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={saving || !selected?.reason}
              onClick={confirmModeration}
              className="btn btn-error rounded-xl"
            >
              {saving ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <Trash2 size={17} />
              )}
              Remove review
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
};

export default AdminReviews;
