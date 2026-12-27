"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Wallet,
  ShoppingBag,
  PackageCheck,
  Star,
  Banknote,
  Percent,
  ReceiptText,
  RefreshCw,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import {
  formatSellerMoney,
  SalesStatCard,
  MonthlyEarningsChart,
  SalesTable,
} from "./SellerSalesUI";

import DashboardOverviewMotion from "@/components/animations/DashboardOverviewMotion";

const SellerAnalytics = ({ mode = "overview" }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  const isEarnings = mode === "earnings";

  useEffect(() => {
    let ignore = false;

    const loadAnalytics = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await apiFetch("/api/sales/seller/overview");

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

    loadAnalytics();

    return () => {
      ignore = true;
    };
  }, [reload]);

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <span
          role="status"
          aria-label="Loading seller analytics"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <p className="font-semibold text-error">{error}</p>

        <button
          type="button"
          onClick={() => setReload((previous) => previous + 1)}
          className="btn btn-outline btn-primary mt-4"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    );
  }

  if (!data) return null;

  const { summary, products, reviews, monthly, recentSales, topProducts } =
    data;

  const productStatuses = [
    {
      label: "Approved",
      value: products.approved,
      style: "bg-success/10 text-success",
      rowStyle: "hover:bg-success/10 active:bg-success/20",
    },
    {
      label: "Pending",
      value: products.pending,
      style: "bg-warning/10 text-warning",
      rowStyle: "hover:bg-warning/10 active:bg-warning/20",
    },
    {
      label: "Rejected",
      value: products.rejected,
      style: "bg-error/10 text-error",
      rowStyle: "hover:bg-error/10 active:bg-error/20",
    },
    {
      label: "Archived",
      value: products.archived,
      style: "bg-base-300 text-base-content/70",
      rowStyle: "hover:bg-base-300/70 active:bg-base-300",
    },
  ];

  const DashboardContainer = isEarnings ? "div" : DashboardOverviewMotion;

  return (
    <DashboardContainer className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">
            {isEarnings ? "My Earnings" : "Seller Overview"}
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            {isEarnings
              ? "Track your revenue, commission and recorded earnings."
              : "Monitor your products, sales and store performance."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setReload((previous) => previous + 1)}
          className="btn btn-outline btn-sm"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </header>

      {isEarnings ? (
        <div
          data-overview-grid
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <SalesStatCard
            title="Gross revenue"
            value={formatSellerMoney(summary.grossInPaisa)}
            icon={Banknote}
            description="Total verified product revenue"
          />

          <SalesStatCard
            title="Platform commission"
            value={formatSellerMoney(summary.commissionInPaisa)}
            icon={Percent}
            description="Commission deducted from sales"
          />

          <SalesStatCard
            title="Net earnings"
            value={formatSellerMoney(summary.earningsInPaisa)}
            icon={Wallet}
            description="Revenue after commission"
          />

          <SalesStatCard
            title="Completed orders"
            value={summary.totalOrders}
            icon={ReceiptText}
          />
        </div>
      ) : (
        <div
          data-overview-grid
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <SalesStatCard
            title="Total earnings"
            value={formatSellerMoney(summary.earningsInPaisa)}
            icon={Wallet}
            description="Net recorded earnings"
          />

          <SalesStatCard
            title="Total sales"
            value={summary.totalSales}
            icon={ShoppingBag}
            description={`${summary.totalOrders} completed orders`}
          />

          <SalesStatCard
            title="Approved products"
            value={products.approved}
            icon={PackageCheck}
            description={`${products.total} total products`}
          />

          <SalesStatCard
            title="Average rating"
            value={`${Number(reviews.averageRating || 0).toFixed(1)} / 5`}
            icon={Star}
            description={`${reviews.totalReviews} customer reviews`}
          />
        </div>
      )}

      {isEarnings && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-base-content/80">
          These earnings are calculated from verified sandbox transactions. Real
          payouts and withdrawals are not enabled.
        </div>
      )}

      <MonthlyEarningsChart monthly={monthly} />

      {!isEarnings && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-base-300 bg-base-100 p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Product status</h2>

              <Link
                href="/dashboard/seller/products"
                className="text-sm font-semibold text-primary"
              >
                View products
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {productStatuses.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between rounded-xl bg-base-200 p-4 transition-colors duration-300 ${item.rowStyle}`}
                >
                  <span className="font-medium">{item.label}</span>

                  <span
                    className={`rounded-full px-4 py-1 text-sm font-bold ${item.style}`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-base-300 bg-base-100 p-5">
            <h2 className="text-lg font-bold">Best-selling products</h2>

            {topProducts.length === 0 ? (
              <p className="py-12 text-center text-sm text-base-content/60">
                Your best-selling products will appear after your first verified
                sale.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-base-300">
                {topProducts.map((product) => (
                  <div
                    key={product.productId}
                    className="flex items-center gap-3 py-4"
                  >
                    {product.thumbnail && (
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="h-12 w-16 shrink-0 rounded-lg object-cover"
                        loading="lazy"
                      />
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{product.name}</p>

                      <p className="mt-1 text-xs text-base-content/60">
                        {product.totalSales} sales
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-primary">
                      {formatSellerMoney(product.earningsInPaisa)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Recent sales</h2>

          <Link
            href="/dashboard/seller/sales"
            className="text-sm font-semibold text-primary"
          >
            View all sales
          </Link>
        </div>

        <SalesTable sales={recentSales} />
      </section>
    </DashboardContainer>
  );
};
export default SellerAnalytics;
