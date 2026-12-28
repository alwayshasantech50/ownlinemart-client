"use client";

import { useEffect, useState } from "react";

import { Search, RefreshCw, ChevronLeft, ChevronRight, X } from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import {
  formatAdminStatus,
  AdminOrdersTable,
  AdminPaymentsTable,
} from "./AdminCommerceUI";

const orderStatuses = ["pending", "paid", "failed", "cancelled"];

const paymentStatuses = [
  "initializing",
  "session_created",
  "initiation_failed",
  "initiation_unknown",
  "verified",
  "failed",
  "cancelled",
  "review_required",
];

const AdminCommerceHistory = ({ mode = "orders" }) => {
  const isOrders = mode === "orders";

  const statuses = isOrders ? orderStatuses : paymentStatuses;

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [period, setPeriod] = useState("all");
  const [page, setPage] = useState(1);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadRecords = async () => {
      setLoading(true);
      setError("");

      try {
        const parameters = new URLSearchParams({
          page: String(page),
          pageSize: "10",
          status,
          period,
          q: search,
        });

        const endpoint = isOrders ? "orders" : "payments";

        const result = await apiFetch(
          `/api/admin/commerce/${endpoint}?${parameters}`,
        );

        if (!ignore) {
          setData(result);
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

    loadRecords();

    return () => {
      ignore = true;
    };
  }, [isOrders, page, search, status, period, reload]);

  const handleSearch = (event) => {
    event.preventDefault();

    setPage(1);
    setSearch(searchInput.trim());
  };

  const resetFilters = () => {
    setSearchInput("");
    setSearch("");
    setStatus("all");
    setPeriod("all");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">
            {isOrders ? "All Orders" : "Payments"}
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            {isOrders
              ? "Monitor orders across the marketplace."
              : "Monitor payment verification, gateway status and risk-review records."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setReload((previous) => previous + 1)}
          className="btn btn-outline btn-sm"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </header>

      <section className="rounded-2xl border border-base-300 bg-base-100 p-5">
        <form
          onSubmit={handleSearch}
          className="flex flex-wrap items-center gap-3"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <label className="input input-bordered flex min-w-0 flex-1 items-center gap-2">
              <Search size={18} className="shrink-0 text-base-content/45" />

              <input
                type="search"
                aria-label="Order or transaction ID"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Order or transaction ID"
                maxLength={50}
                className="min-w-0 w-full"
              />
            </label>

            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </div>

          <select
            aria-label="Status filter"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            className="select select-bordered w-full capitalize sm:w-auto"
          >
            <option value="all">All statuses</option>

            {statuses.map((item) => (
              <option key={item} value={item}>
                {formatAdminStatus(item)}
              </option>
            ))}
          </select>

          <select
            aria-label="Date filter"
            value={period}
            onChange={(event) => {
              setPeriod(event.target.value);
              setPage(1);
            }}
            className="select select-bordered w-full sm:w-auto"
          >
            <option value="all">All time</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="btn btn-ghost"
          >
            <X size={16} />
            Reset
          </button>
        </form>
      </section>

      {loading ? (
        <div className="flex min-h-80 items-center justify-center">
          <span
            role="status"
            aria-label="Loading records"
            className="loading loading-spinner loading-lg text-primary"
          />
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
          <p role="alert" className="text-error">
            {error}
          </p>

          <button
            type="button"
            onClick={() => setReload((previous) => previous + 1)}
            className="btn btn-outline btn-primary mt-4"
          >
            Try again
          </button>
        </div>
      ) : (
        data && (
          <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold">
                {isOrders ? "Order history" : "Payment history"}
              </h2>

              <p className="text-sm text-base-content/60">
                {data.pagination.total} matching records
              </p>
            </div>

            {isOrders ? (
              <AdminOrdersTable orders={data.orders} />
            ) : (
              <AdminPaymentsTable payments={data.payments} />
            )}

            {data.pagination.totalPages > 1 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-base-300 pt-5">
                <p className="text-sm text-base-content/60">
                  Page {data.pagination.page} of {data.pagination.totalPages}
                </p>

                <div className="join">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((previous) => previous - 1)}
                    className="btn btn-outline join-item btn-sm"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

                  <button
                    type="button"
                    disabled={
                      page >= data.pagination.totalPages || page >= 10000
                    }
                    onClick={() => setPage((previous) => previous + 1)}
                    className="btn btn-outline join-item btn-sm"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </section>
        )
      )}
    </div>
  );
};

export default AdminCommerceHistory;
