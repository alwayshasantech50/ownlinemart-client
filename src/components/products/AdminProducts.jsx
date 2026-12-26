"use client";

import { useEffect, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  Archive,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Package,
  Search,
  XCircle,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import { ProductStatus, formatPrice } from "./SellerProductPanel";

import AdminProductPanel from "./AdminProductPanel";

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
    icon: Package,
    style: "bg-violet-100 text-violet-700",
  },
  {
    label: "Pending approval",
    key: "pending",
    icon: Clock,
    style: "bg-amber-100 text-amber-700",
  },
  {
    label: "Approved",
    key: "approved",
    icon: CheckCircle,
    style: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Rejected",
    key: "rejected",
    icon: XCircle,
    style: "bg-red-100 text-red-700",
  },
  {
    label: "Archived",
    key: "archived",
    icon: Archive,
    style: "bg-slate-200 text-slate-700",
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

const ReviewButton = ({ product, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(product._id)}
    className={`btn btn-sm ${
      product.status === "pending" ? "btn-primary" : "btn-outline"
    }`}
  >
    <Eye size={16} />

    {product.status === "pending" ? "Review" : "View"}
  </button>
);

const AdminProducts = () => {
  const reduceMotion = useReducedMotion();

  const [searchInput, setSearchInput] = useState("");

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("all");

  const [page, setPage] = useState(1);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  const [selectedProduct, setSelectedProduct] = useState(null);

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
          `/api/products/admin/products?${params.toString()}`,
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
    setLoading(true);

    setError("");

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

  const finishModeration = () => {
    setSelectedProduct(null);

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

      <header>
        <h1 className="text-3xl font-bold tracking-tight">
          Product Management
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Review submissions and manage marketplace product listings.
        </p>
      </header>

      {/* Statistics cards */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {summaryItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.key}
              className="rounded-2xl border border-base-300 bg-base-100 p-4 sm:p-5"
            >
              <div
                className={`flex size-10 items-center justify-center rounded-xl ${item.style}`}
              >
                <Icon size={21} />
              </div>

              <p className="mt-4 text-xs font-semibold text-slate-500">
                {item.label}
              </p>

              <p className="mt-2 text-2xl font-extrabold">
                {summary ? summary[item.key] : "—"}
              </p>
            </div>
          );
        })}
      </div>

      {/* Search and filters */}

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
                aria-label="Search marketplace products"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                maxLength={80}
                placeholder="Search product, seller or category..."
                className="input w-full pl-10"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>

          <select
            aria-label="Filter by product status"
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

      {/* Product moderation panel */}

      {selectedProduct && (
        <AdminProductPanel
          key={selectedProduct}
          productId={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onDone={finishModeration}
        />
      )}

      {/* Product listing */}

      <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100">
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <span
              role="status"
              aria-label="Loading marketplace products"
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
            <Package size={40} className="mx-auto text-primary" />

            <h2 className="mt-4 text-lg font-bold">No matching products</h2>

            <p className="mt-2 text-sm text-slate-500">
              There are no products matching your current filters.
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

                      <p className="mt-2 font-semibold text-primary">
                        {formatPrice(product.effectivePriceInPaisa)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-between gap-3">
                    <ProductStatus status={product.status} />

                    <p className="text-xs text-slate-500">
                      {formatDate(product.submittedAt || product.createdAt)}
                    </p>
                  </div>

                  <p className="text-sm">
                    Seller: <strong>{product.sellerName}</strong>
                  </p>

                  <ReviewButton
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                </article>
              ))}
            </div>

            {/* Desktop product table */}

            <div className="hidden overflow-x-auto lg:block">
              <table className="table min-w-[900px]">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Seller</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>
                        <div className="flex min-w-44 items-center gap-3">
                          <ProductImage product={product} />

                          <p className="max-w-40 break-words font-semibold">
                            {product.name}
                          </p>
                        </div>
                      </td>

                      <td className="font-medium">{product.sellerName}</td>

                      <td>{product.categoryName}</td>

                      <td>
                        <p className="font-semibold text-primary">
                          {formatPrice(product.effectivePriceInPaisa)}
                        </p>

                        {product.discountPriceInPaisa != null && (
                          <p className="text-xs text-slate-500 line-through">
                            {formatPrice(product.priceInPaisa)}
                          </p>
                        )}
                      </td>

                      <td>
                        <ProductStatus status={product.status} />
                      </td>

                      <td className="whitespace-nowrap text-xs">
                        {formatDate(product.submittedAt || product.createdAt)}
                      </td>

                      <td>
                        <ReviewButton
                          product={product}
                          onSelect={setSelectedProduct}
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

export default AdminProducts;
