"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  Archive,
  CheckCircle,
  FileArchive,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { formatFileSize } from "@/lib/product-upload";

import { ProductStatus, formatPrice } from "./SellerProductPanel";

const endpoint = "/api/products/admin/products";

const actionInformation = {
  approve: {
    title: "Approve product",
    description:
      "This product will become eligible for public marketplace listings.",
    button: "Confirm approval",
    style: "btn-success",
  },

  reject: {
    title: "Reject product",
    description:
      "The Seller will receive your rejection reason and may correct the product before resubmitting.",
    button: "Confirm rejection",
    style: "btn-error",
  },

  archive: {
    title: "Archive product",
    description:
      "This product will no longer be eligible for new purchases. Existing records and files will be preserved.",
    button: "Confirm archive",
    style: "btn-warning",
  },

  delete: {
    title: "Delete product",
    description:
      "The archived listing will be removed from normal product management. Historical records and files will be preserved.",
    button: "Confirm deletion",
    style: "btn-error",
  },
};

const AdminProductPanel = ({ productId, onClose, onDone }) => {
  const reduceMotion = useReducedMotion();

  const panelRef = useRef(null);

  const [product, setProduct] = useState(null);

  const [action, setAction] = useState("");

  const [reason, setReason] = useState("");

  const [loading, setLoading] = useState(true);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadProduct = async () => {
      try {
        const data = await apiFetch(`${endpoint}/${productId}`);

        if (!ignore) {
          setProduct(data.product);
        }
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

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [productId, reload]);

  useEffect(() => {
    panelRef.current?.focus({
      preventScroll: true,
    });

    panelRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [reduceMotion]);

  const selectAction = (value) => {
    setAction(value);

    setReason("");
  };

  const handleModeration = async (event) => {
    event.preventDefault();

    if (!action || busy) return;

    if (action === "reject" && reason.trim().length < 5) {
      toast.error("Please provide a valid rejection reason.");

      return;
    }

    setBusy(true);

    try {
      const data = await apiFetch(`${endpoint}/${product._id}/moderate`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          action,

          reason: reason.trim(),

          updatedAt: product.updatedAt,
        }),
      });

      toast.success(data.message);

      onDone();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  const pending = product?.status === "pending";

  const archived = product?.status === "archived";

  const confirmation = actionInformation[action];

  return (
    <motion.section
      ref={panelRef}
      tabIndex={-1}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="scroll-mt-24 rounded-2xl border border-primary/20 bg-base-100 p-5 sm:p-7"
    >
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-primary">
            <ShieldCheck size={22} />
          </div>

          <h2 className="text-lg font-bold">Product review</h2>
        </div>

        <button
          type="button"
          aria-label="Close product review"
          disabled={busy}
          onClick={onClose}
          className="btn btn-circle btn-ghost btn-sm"
        >
          <X size={20} />
        </button>
      </header>

      {loading ? (
        <div className="flex min-h-40 items-center justify-center">
          <span
            role="status"
            aria-label="Loading product details"
            className="loading loading-spinner loading-lg text-primary"
          />
        </div>
      ) : error ? (
        <div className="space-y-3">
          <p role="alert" className="text-error">
            {error}
          </p>

          <button
            type="button"
            className="btn btn-outline btn-sm"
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
        product && (
          <div className="space-y-6">
            {/* Product information */}

            <div className="grid gap-6 md:grid-cols-[260px_1fr]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.thumbnail}
                alt={product.name}
                className="aspect-video w-full rounded-xl object-cover"
              />

              <div className="min-w-0 space-y-3">
                <ProductStatus status={product.status} />

                <h3 className="break-words text-2xl font-bold">
                  {product.name}
                </h3>

                <p className="text-sm text-slate-500">{product.categoryName}</p>

                <p className="text-sm">
                  Seller: <strong>{product.sellerName}</strong>
                </p>

                <p className="text-xl font-bold text-primary">
                  {formatPrice(product.effectivePriceInPaisa)}
                </p>

                <p className="text-sm leading-6">{product.shortDescription}</p>
              </div>
            </div>

            {product.rejectionReason && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <p className="font-semibold">Previous rejection reason</p>

                <p className="mt-2 break-words">{product.rejectionReason}</p>
              </div>
            )}

            <div>
              <h4 className="font-semibold">Full description</h4>

              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7">
                {product.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(product.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-base-200 px-3 py-1 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Product previews */}

            <div>
              <h4 className="mb-3 font-semibold">Preview images</h4>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {(product.previewImages || []).map((url, index) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={`${url}-${index}`}
                    src={url}
                    alt={`${product.name} preview ${index + 1}`}
                    loading="lazy"
                    className="aspect-video w-full rounded-xl object-cover"
                  />
                ))}
              </div>
            </div>

            {/* Digital file metadata */}

            <div className="flex items-center gap-4 rounded-xl border border-base-300 p-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-primary">
                <FileArchive size={25} />
              </div>

              <div className="min-w-0">
                <p className="break-words text-sm font-semibold">
                  {product.digitalFile?.originalName || "Digital product file"}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {product.fileType} · {formatFileSize(product.fileSize || 0)}
                </p>

                <p className="mt-1 text-xs text-emerald-600">
                  Privately stored
                </p>
              </div>
            </div>

            {/* Moderation actions */}

            <div className="border-t border-base-300 pt-5">
              <h4 className="font-bold">Moderation actions</h4>

              <div className="mt-4 flex flex-wrap gap-3">
                {pending && (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => selectAction("approve")}
                      className="btn btn-success btn-sm"
                    >
                      <CheckCircle size={17} />
                      Approve
                    </button>

                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => selectAction("reject")}
                      className="btn btn-error btn-sm"
                    >
                      <XCircle size={17} />
                      Reject
                    </button>
                  </>
                )}

                {!archived && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => selectAction("archive")}
                    className="btn btn-warning btn-sm"
                  >
                    <Archive size={17} />
                    Archive
                  </button>
                )}

                {archived && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => selectAction("delete")}
                    className="btn btn-error btn-sm"
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                )}
              </div>
            </div>

            {/* Confirmation form */}

            {confirmation && (
              <motion.form
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleModeration}
                className="space-y-4 rounded-xl border border-base-300 bg-base-200/40 p-5"
              >
                <h4 className="font-bold">{confirmation.title}</h4>

                <p className="text-sm leading-6 text-slate-500">
                  {confirmation.description}
                </p>

                {action === "reject" && (
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">
                      Rejection reason
                    </span>

                    <textarea
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      minLength={5}
                      maxLength={500}
                      rows={4}
                      required
                      disabled={busy}
                      placeholder="Explain what the Seller needs to improve..."
                      className="textarea w-full"
                    />

                    <span className="text-xs text-slate-500">
                      {reason.length}/500
                    </span>
                  </label>
                )}

                <div className="flex flex-wrap justify-end gap-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setAction("")}
                    className="btn btn-outline"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={busy}
                    className={`btn ${confirmation.style}`}
                  >
                    {busy ? "Processing..." : confirmation.button}
                  </button>
                </div>
              </motion.form>
            )}
          </div>
        )
      )}
    </motion.section>
  );
};

export default AdminProductPanel;
