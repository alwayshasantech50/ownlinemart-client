"use client";

import { useEffect, useState } from "react";

import {
  Banknote,
  ShoppingBag,
  Wallet,
  Percent,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import { formatSellerMoney, SalesStatCard, SalesTable } from "./SellerSalesUI";

const SellerSales = () => {
  const [period, setPeriod] = useState("all");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadSales = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await apiFetch(
          `/api/sales/seller?period=${period}&page=${page}&pageSize=8`,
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

    loadSales();

    return () => {
      ignore = true;
    };
  }, [period, page, reload]);

  const handlePeriodChange = (event) => {
    setPeriod(event.target.value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">My Sales</h1>

          <p className="mt-2 text-sm text-base-content/60">
            View verified sales of your digital products.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Sales period"
            value={period}
            onChange={handlePeriodChange}
            className="select select-bordered"
          >
            <option value="all">All time</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>

          <button
            type="button"
            aria-label="Refresh sales"
            onClick={() => setReload((previous) => previous + 1)}
            className="btn btn-outline"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </header>

      {loading ? (
        <div className="flex min-h-80 items-center justify-center">
          <span
            role="status"
            aria-label="Loading sales"
            className="loading loading-spinner loading-lg text-primary"
          />
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
          <p className="text-error">{error}</p>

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
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <SalesStatCard
                title="Total sales"
                value={data.summary.totalSales}
                icon={ShoppingBag}
                description={`${data.summary.totalOrders} completed orders`}
              />

              <SalesStatCard
                title="Gross revenue"
                value={formatSellerMoney(data.summary.grossInPaisa)}
                icon={Banknote}
              />

              <SalesStatCard
                title="Commission"
                value={formatSellerMoney(data.summary.commissionInPaisa)}
                icon={Percent}
              />

              <SalesStatCard
                title="Net earnings"
                value={formatSellerMoney(data.summary.earningsInPaisa)}
                icon={Wallet}
              />
            </div>

            <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold">Sales history</h2>

                <span className="text-sm text-base-content/60">
                  {data.pagination.total} sales records
                </span>
              </div>

              <SalesTable sales={data.sales} />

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
                      disabled={page >= data.pagination.totalPages}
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
          </>
        )
      )}
    </div>
  );
};

export default SellerSales;
