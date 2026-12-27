"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ShoppingBag,
  Download,
  FileArchive,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star,
} from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { formatFileSize } from "@/lib/product-upload";

import { formatProductPrice } from "@/components/products/PublicProductCard";

const PAGE_SIZE = 8;

const getPurchaseKey = (purchase) =>
  `${purchase.orderId}-${purchase.productId}`;

const formatPurchaseDate = (value) => {
  if (!value) return "Unavailable";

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

const PurchaseCard = ({ purchase, downloading, onDownload }) => {
  const purchaseKey = getPurchaseKey(purchase);

  const isDownloading = downloading === purchaseKey;

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
      <div className="relative overflow-hidden bg-base-200">
        {purchase.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={purchase.thumbnail}
            alt={purchase.name}
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
        ) : (
          <div className="flex aspect-video items-center justify-center text-base-content/40">
            <FileArchive size={40} />
          </div>
        )}

        <span className="absolute right-3 top-3 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          Purchased
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-primary">
          {purchase.categoryName}
        </p>

        <h2 className="mt-2 break-words text-lg font-bold">{purchase.name}</h2>

        <p className="mt-1 text-sm text-base-content/60">
          By {purchase.sellerName}
        </p>

        <div className="mt-5 space-y-3 rounded-xl bg-base-200/60 p-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-base-content/60">
              <CalendarDays size={16} />
              Purchased
            </span>

            <span className="font-medium">
              {formatPurchaseDate(purchase.purchasedAt)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-base-content/60">
              <FileArchive size={16} />
              File
            </span>

            <span className="text-right font-medium">
              {purchase.fileType || "Digital file"}

              {Number.isFinite(purchase.fileSize) &&
                ` · ${formatFileSize(purchase.fileSize)}`}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-base-300 pt-3">
            <span className="text-base-content/60">Paid amount</span>

            <span className="font-bold text-primary">
              {formatProductPrice(purchase.priceInPaisa)}
            </span>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <button
            type="button"
            disabled={!purchase.downloadAvailable || Boolean(downloading)}
            onClick={() => onDownload(purchase)}
            className="btn btn-primary w-full"
          >
            {isDownloading ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <Download size={18} />
            )}

            {isDownloading
              ? "Preparing download..."
              : purchase.downloadAvailable
                ? "Download file"
                : "File unavailable"}
          </button>
          <Link
            href={`/dashboard/buyer/reviews/write/${purchase.orderId}/${purchase.productId}`}
            className="btn btn-outline btn-primary mt-3 w-full"
          >
            <Star size={18} />
            Write or edit review
          </Link>
        </div>
      </div>
    </article>
  );
};

const BuyerPurchases = ({ heading = "My Purchases" }) => {
  const reduceMotion = useReducedMotion();

  const downloadLock = useRef(false);

  const [purchases, setPurchases] = useState([]);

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

  const [downloading, setDownloading] = useState("");

  useEffect(() => {
    let ignore = false;

    const controller = new AbortController();

    const loadPurchases = async () => {
      try {
        const data = await apiFetch(
          `/api/orders/buyer/purchases?page=${page}&pageSize=${PAGE_SIZE}`,
          {
            signal: controller.signal,
          },
        );

        if (!ignore) {
          setPurchases(data.purchases || []);

          setPagination(data.pagination);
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

    loadPurchases();

    return () => {
      ignore = true;

      controller.abort();
    };
  }, [page, reload]);

  const handleDownload = async (purchase) => {
    if (downloadLock.current || !purchase.downloadAvailable) {
      return;
    }

    downloadLock.current = true;

    setDownloading(getPurchaseKey(purchase));

    try {
      const data = await apiFetch(
        `/api/orders/buyer/purchases/${purchase.orderId}/${purchase.productId}/download`,
        {
          method: "POST",
        },
      );

      if (!data?.downloadURL) {
        throw new Error("Unable to prepare your download.");
      }

      const url = new URL(data.downloadURL);

      if (url.protocol !== "https:" || url.username || url.password) {
        throw new Error("Invalid secure download link.");
      }

      // Use the temporary signed URL immediately.
      // Never store it in localStorage.
      const link = document.createElement("a");

      link.href = url.toString();

      link.rel = "noreferrer";

      link.referrerPolicy = "no-referrer";

      link.setAttribute("download", "");

      document.body.appendChild(link);

      link.click();

      link.remove();

      toast.success("Download requested. Check your browser's downloads.");
    } catch (error) {
      toast.error(error.message || "Unable to download the file.");
    } finally {
      downloadLock.current = false;

      setDownloading("");
    }
  };

  const changePage = (nextPage) => {
    if (
      nextPage < 1 ||
      nextPage > pagination.totalPages ||
      loading ||
      downloading
    ) {
      return;
    }

    setError("");

    setLoading(true);

    setPage(nextPage);
  };

  const retry = () => {
    setError("");

    setLoading(true);

    setReload((previous) => previous + 1);
  };

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {heading}
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            Access and download your purchased digital products.
          </p>
        </div>

        <Link href="/explore-products" className="btn btn-outline btn-primary">
          <ShoppingBag size={18} />
          Explore products
        </Link>
      </header>

      <div className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-violet-50 p-4">
        <ShieldCheck size={23} className="shrink-0 text-violet-600" />

        <p className="text-xs leading-6 text-violet-900 sm:text-sm">
          Your purchased files are securely stored. Download links are generated
          individually and expire after 60 seconds.
        </p>
      </div>

      {loading ? (
        <div
          role="status"
          aria-label="Loading purchases"
          className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3"
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-base-300 bg-base-100"
            >
              <div className="skeleton aspect-video w-full rounded-none" />

              <div className="space-y-4 p-5">
                <div className="skeleton h-4 w-24" />

                <div className="skeleton h-6 w-3/4" />

                <div className="skeleton h-32 w-full" />

                <div className="skeleton h-12 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 px-5 py-12 text-center">
          <h2 className="text-lg font-bold">Unable to load purchases</h2>

          <p
            role="alert"
            className="mt-3 break-words text-sm text-base-content/60"
          >
            {error}
          </p>

          <button
            type="button"
            onClick={retry}
            className="btn btn-primary mt-5"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-base-content/70">
              {pagination.total} purchased{" "}
              {pagination.total === 1 ? "product" : "products"}
            </p>
          </div>

          {purchases.length === 0 ? (
            <div className="rounded-2xl border border-base-300 bg-base-100 px-5 py-16 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-violet-100 text-primary">
                <ShoppingBag size={30} />
              </div>

              <h2 className="mt-5 text-xl font-bold">
                {pagination.total === 0
                  ? "No purchases yet"
                  : "No purchases on this page"}
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-base-content/60">
                {pagination.total === 0
                  ? "Your purchased digital products will appear here after successful payment."
                  : "Return to the previous page to view your purchases."}
              </p>

              {pagination.total === 0 && (
                <Link href="/explore-products" className="btn btn-primary mt-6">
                  Explore products
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {purchases.map((purchase) => (
                <PurchaseCard
                  key={getPurchaseKey(purchase)}
                  purchase={purchase}
                  downloading={downloading}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                type="button"
                disabled={page <= 1 || Boolean(downloading)}
                onClick={() => changePage(page - 1)}
                className="btn btn-outline btn-sm"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm font-medium">
                Page {page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={page >= pagination.totalPages || Boolean(downloading)}
                onClick={() => changePage(page + 1)}
                className="btn btn-outline btn-sm"
              >
                Next
                <ChevronRight size={17} />
              </button>
            </div>
          )}
        </>
      )}
    </motion.section>
  );
};

export default BuyerPurchases;
