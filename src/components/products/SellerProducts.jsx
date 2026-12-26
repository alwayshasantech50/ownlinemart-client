"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  Archive,
  ChevronLeft,
  ChevronRight,
  Eye,
  PackagePlus,
  Pencil,
  Search,
  Star,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import SellerProductPanel, {
  ProductStatus,
  formatPrice,
} from "./SellerProductPanel";

const statuses = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "archived", label: "Archived" },
];

const summaryItems = [
  {
    label: "Total products",
    key: "total",
    color: "text-primary",
  },
  {
    label: "Pending",
    key: "pending",
    color: "text-amber-600",
  },
  {
    label: "Approved",
    key: "approved",
    color: "text-emerald-600",
  },
  {
    label: "Rejected",
    key: "rejected",
    color: "text-red-600",
  },
  {
    label: "Archived",
    key: "archived",
    color: "text-slate-600",
  },
];

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

const ProductImage = ({ product }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={product.thumbnail}
    alt={product.name}
    loading="lazy"
    className="h-14 w-20 shrink-0 rounded-lg object-cover"
  />
);

const ProductPrice = ({ product }) => (
  <div className="whitespace-nowrap">
    <p className="font-bold text-primary">
      {formatPrice(product.effectivePriceInPaisa)}
    </p>

    {product.discountPriceInPaisa !== null &&
      product.discountPriceInPaisa !== undefined && (
        <p className="text-xs text-slate-500 line-through">
          {formatPrice(product.priceInPaisa)}
        </p>
      )}
  </div>
);

const ProductRating = ({ product }) => (
  <div className="flex items-center gap-1 whitespace-nowrap">
    <Star size={15} className="fill-amber-400 text-amber-400" />

    <span>{Number(product.averageRating || 0).toFixed(1)}</span>

    <span className="text-xs text-slate-500">
      ({product.totalReviews || 0})
    </span>
  </div>
);

const ProductActions = ({ product, onSelect }) => {
  const archived = product.status === "archived";

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        title="View details"
        aria-label={`View ${product.name}`}
        onClick={() => onSelect(product, "view")}
        className="btn btn-ghost btn-sm"
      >
        <Eye size={17} />
      </button>

      <button
        type="button"
        title="Edit product"
        aria-label={`Edit ${product.name}`}
        disabled={archived}
        onClick={() => onSelect(product, "edit")}
        className="btn btn-ghost btn-sm"
      >
        <Pencil size={17} />
      </button>

      <button
        type="button"
        title="Archive product"
        aria-label={`Archive ${product.name}`}
        disabled={archived}
        onClick={() => onSelect(product, "archive")}
        className="btn btn-ghost btn-sm text-error"
      >
        <Archive size={17} />
      </button>
    </div>
  );
};

const SellerProducts = () => {
  const reduceMotion = useReducedMotion();

  const [searchInput, setSearchInput] = useState("");

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("all");

  const [page, setPage] = useState(1);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  const [selection, setSelection] = useState(null);

  useEffect(() => {
    let ignore = false;

    const loadProducts = async () => {
      try {
        const params = new URLSearchParams({
          search,
          status,

          page: String(page),

          pageSize: "8",
        });

        const data = await apiFetch(
          `/api/products/seller/products?${params.toString()}`,
        );

        if (!ignore) {
          setResult(data);

          setError("");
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

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [search, status, page, reload]);

  const refresh = () => {
    setError("");

    setLoading(true);

    setReload((previous) => previous + 1);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    setSearch(searchInput.trim());

    setPage(1);

    refresh();
  };

  const handleStatusChange = (event) => {
    setStatus(event.target.value);

    setPage(1);

    refresh();
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);

    refresh();
  };

  const clearFilters = () => {
    setSearchInput("");

    setSearch("");

    setStatus("all");

    setPage(1);

    refresh();
  };

  const selectProduct = (product, mode) => {
    setSelection({
      id: product._id,
      mode,
    });
  };

  const finishAction = () => {
    setSelection(null);

    refresh();
  };

  const products = result?.products || [];

  const summary = result?.summary;

  const pagination = result?.pagination;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-w-0 space-y-6"
    >
      {/* Page heading */}

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Products</h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your marketplace product listings.
          </p>
        </div>

        <Link
          href="/dashboard/seller/products/add"
          className="btn btn-primary self-start"
        >
          <PackagePlus size={18} />
          Add product
        </Link>
      </header>

      {/* Product statistics */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {summaryItems.map((item) => (
          <div
            key={item.key}
            className="rounded-2xl border border-base-300 bg-base-100 p-5"
          >
            <p className="text-xs font-medium text-slate-500">{item.label}</p>

            <p className={`mt-2 text-2xl font-extrabold ${item.color}`}>
              {summary ? summary[item.key] : "—"}
            </p>
          </div>
        ))}
      </div>

      {/* Search and filter */}

      <section className="rounded-2xl border border-base-300 bg-base-100 p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <form onSubmit={handleSearch} className="flex min-w-0 flex-1 gap-2">
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                aria-label="Search products"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                maxLength={80}
                placeholder="Search name, category or tag..."
                className="input w-full pl-10"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={handleStatusChange}
            className="select w-full lg:w-48"
          >
            {statuses.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Details, edit and archive panel */}

      {selection && (
        <SellerProductPanel
          key={`${selection.id}-${selection.mode}`}
          selection={selection}
          onClose={() => setSelection(null)}
          onDone={finishAction}
        />
      )}

      {/* Product listing */}

      <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100">
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <span
              role="status"
              aria-label="Loading products"
              className="loading loading-spinner loading-lg text-primary"
            />
          </div>
        ) : error ? (
          <div className="space-y-4 p-6">
            <p role="alert" className="text-error">
              {error}
            </p>

            <button
              type="button"
              onClick={refresh}
              className="btn btn-outline btn-sm"
            >
              Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <PackagePlus size={40} className="mx-auto text-primary" />

            <h2 className="mt-4 text-lg font-bold">No matching products</h2>

            <p className="mt-2 text-sm text-slate-500">
              Try changing the filters or adding a new product.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-outline mt-5"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {/* Mobile product cards */}

            <div className="divide-y divide-base-300 lg:hidden">
              {products.map((product) => (
                <article key={product._id} className="space-y-4 p-4">
                  <div className="flex items-start gap-3">
                    <ProductImage product={product} />

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words font-bold">{product.name}</h3>

                      <p className="text-xs text-slate-500">
                        {product.categoryName}
                      </p>

                      <div className="mt-2">
                        <ProductPrice product={product} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <ProductStatus status={product.status} />

                    <span className="text-sm">
                      {product.totalSales || 0} sales
                    </span>

                    <ProductRating product={product} />
                  </div>

                  <p className="text-xs text-slate-500">
                    Created: {formatDate(product.createdAt)}
                  </p>

                  {product.status === "rejected" && product.rejectionReason && (
                    <p className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
                      {product.rejectionReason}
                    </p>
                  )}

                  <ProductActions product={product} onSelect={selectProduct} />
                </article>
              ))}
            </div>

            {/* Desktop table */}

            <div className="hidden overflow-x-auto lg:block">
              <table className="table min-w-[940px]">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Sales</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>
                        <div className="flex min-w-44 items-center gap-3">
                          <ProductImage product={product} />

                          <div>
                            <p className="max-w-44 break-words font-semibold">
                              {product.name}
                            </p>

                            {product.status === "rejected" &&
                              product.rejectionReason && (
                                <p className="mt-1 max-w-44 break-words text-xs text-error">
                                  {product.rejectionReason}
                                </p>
                              )}
                          </div>
                        </div>
                      </td>

                      <td>{product.categoryName}</td>

                      <td>
                        <ProductPrice product={product} />
                      </td>

                      <td>{product.totalSales || 0}</td>

                      <td>
                        <ProductRating product={product} />
                      </td>

                      <td>
                        <ProductStatus status={product.status} />
                      </td>

                      <td className="whitespace-nowrap text-xs">
                        {formatDate(product.createdAt)}
                      </td>

                      <td>
                        <ProductActions
                          product={product}
                          onSelect={selectProduct}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base-300 p-4">
              <p className="text-sm text-slate-500">
                {pagination.total} matching products · Page {pagination.page} of{" "}
                {pagination.totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                  className="btn btn-outline btn-sm"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => handlePageChange(pagination.page + 1)}
                  className="btn btn-outline btn-sm"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </motion.div>
  );
};

export default SellerProducts;
