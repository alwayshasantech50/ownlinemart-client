"use client";

import { useEffect, useRef, useState } from "react";

import { X, Check, LoaderCircle, ExternalLink } from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import ApplicationStatusBadge from "./ApplicationStatusBadge";

const ReviewApplicationDialog = ({ application, onClose, onReviewed }) => {
  const dialogRef = useRef(null);

  const [reason, setReason] = useState("");

  const [processing, setProcessing] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const handleDecision = async (decision) => {
    if (processing) {
      return;
    }

    if (decision === "rejected" && reason.trim().length < 5) {
      const message = "Please provide a clear rejection reason.";

      setErrorMessage(message);
      toast.error(message);

      return;
    }

    setProcessing(decision);
    setErrorMessage("");

    try {
      const data = await apiFetch(
        `/api/seller-applications/admin/${application.id}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            decision,

            reason: decision === "rejected" ? reason.trim() : "",
          }),
        },
      );

      toast.success(data.message);

      onReviewed();
    } catch (error) {
      const message = error.message || "Unable to review this application.";

      setErrorMessage(message);
      toast.error(message);
    } finally {
      setProcessing("");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="review-application-title"
      onCancel={(event) => {
        event.preventDefault();

        if (!processing) {
          onClose();
        }
      }}
      className="modal"
    >
      <div className="modal-box max-w-3xl rounded-3xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <ApplicationStatusBadge status={application.status} />

            <h2
              id="review-application-title"
              className="mt-4 text-2xl font-extrabold"
            >
              {application.storeName}
            </h2>

            <p className="mt-2 text-sm text-base-content/65">
              Submitted by {application.applicantName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={Boolean(processing)}
            aria-label="Close application review"
            className="btn btn-ghost btn-circle"
          >
            <X size={22} />
          </button>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-base-200 p-4">
            <p className="text-xs font-semibold text-base-content/55">
              Applicant email
            </p>

            <p className="mt-2 break-all text-sm font-semibold">
              {application.applicantEmail}
            </p>
          </div>

          <div className="rounded-2xl bg-base-200 p-4">
            <p className="text-xs font-semibold text-base-content/55">
              Digital asset focus
            </p>

            <p className="mt-2 break-words text-sm font-semibold">
              {application.assetFocus}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-extrabold">Store description</h3>

          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-base-content/70">
            {application.storeDescription}
          </p>

          {application.portfolioUrl && (
            <a
              href={application.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary"
            >
              View portfolio
              <ExternalLink size={16} />
            </a>
          )}
        </div>

        {application.status === "pending" ? (
          <div className="mt-8 border-t border-base-300 pt-6">
            <p className="rounded-xl bg-violet-50 p-4 text-sm leading-6 text-violet-900">
              Approving this application will grant the applicant Seller
              permissions.
            </p>

            <label
              htmlFor="rejection-reason"
              className="mb-2 mt-5 block text-sm font-semibold"
            >
              Rejection reason
            </label>

            <textarea
              id="rejection-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              maxLength={500}
              rows={3}
              disabled={Boolean(processing)}
              placeholder="Required only when rejecting..."
              className="textarea w-full rounded-xl"
            />

            {errorMessage && (
              <p role="alert" className="mt-4 text-sm text-red-600">
                {errorMessage}
              </p>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => handleDecision("rejected")}
                disabled={Boolean(processing)}
                className="btn btn-error btn-outline rounded-xl"
              >
                {processing === "rejected"
                  ? "Rejecting..."
                  : "Reject application"}
              </button>

              <button
                type="button"
                onClick={() => handleDecision("approved")}
                disabled={Boolean(processing)}
                className="btn btn-primary rounded-xl"
              >
                {processing === "approved" ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <Check size={18} />
                )}
                Approve seller
              </button>
            </div>
          </div>
        ) : application.status === "rejected" ? (
          <div className="mt-7 rounded-2xl bg-red-50 p-5">
            <h3 className="font-extrabold text-red-800">Rejection reason</h3>

            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-red-700">
              {application.rejectionReason}
            </p>
          </div>
        ) : (
          <p className="mt-7 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
            This application has already been approved.
          </p>
        )}
      </div>
    </dialog>
  );
};

export default ReviewApplicationDialog;
