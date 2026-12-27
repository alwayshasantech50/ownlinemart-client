"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  ShoppingBag,
  Wallet,
  ReceiptText,
  Star,
  Clock,
  RefreshCw,
  ArrowUpRight,
  Package,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import DashboardOverviewMotion from "@/components/animations/DashboardOverviewMotion";

const formatMoney = (amountInPaisa = 0) => {
  return `৳${(Number(amountInPaisa) / 100).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};

const BuyerStatCard = ({
  title,
  value,
  icon: Icon,
  iconStyle,
  description,
}) => {
  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-base-content/70">{title}</p>

        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
        >
          <Icon size={22} />
        </div>
      </div>

      <h3 className="mt-4 break-words text-2xl font-extrabold">{value}</h3>

      <p className="mt-2 text-xs text-base-content/60">{description}</p>
    </div>
  );
};

const BuyerOverviewAnalytics = () => {
  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadOverview = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await apiFetch("/api/orders/buyer/overview");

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

    loadOverview();

    return () => {
      ignore = true;
    };
  }, [reload]);

  if (loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <span
          role="status"
          aria-label="Loading buyer overview"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <p role="alert" className="font-semibold text-error">
          {error}
        </p>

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

  const { summary, recentPurchases, recentOrders, activeCheckout } = data;

  return (
    <DashboardOverviewMotion className="mt-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold">Your activity</h2>

        <button
          type="button"
          onClick={() => setReload((previous) => previous + 1)}
          className="btn btn-outline btn-sm"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      <div
        data-overview-grid
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <BuyerStatCard
          title="Purchased products"
          value={summary.totalPurchasedProducts}
          icon={ShoppingBag}
          iconStyle="bg-blue-100 text-blue-700"
          description="Products in your collection"
        />

        <BuyerStatCard
          title="Total spending"
          value={formatMoney(summary.totalSpentInPaisa)}
          icon={Wallet}
          iconStyle="bg-emerald-100 text-emerald-700"
          description="Total verified payments"
        />

        <BuyerStatCard
          title="Completed orders"
          value={summary.totalOrders}
          icon={ReceiptText}
          iconStyle="bg-violet-100 text-violet-700"
          description="Successfully paid orders"
        />

        <BuyerStatCard
          title="Reviews written"
          value={summary.totalReviews}
          icon={Star}
          iconStyle="bg-amber-100 text-amber-700"
          description="Your product reviews"
        />
      </div>

      {activeCheckout && (
        <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Clock size={24} />
              </div>

              <div>
                <h3 className="font-bold">Unfinished checkout</h3>

                <p className="mt-1 text-sm text-base-content/70">
                  You have an order awaiting a final payment outcome.
                </p>

                <p className="mt-2 font-semibold">
                  Order amount: {formatMoney(activeCheckout.totalInPaisa)}
                </p>
              </div>
            </div>

            <Link
              href={`/payment-result?orderId=${encodeURIComponent(
                activeCheckout.orderId,
              )}`}
              className="btn btn-primary btn-sm"
            >
              Check payment status
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      )}

      <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Recent purchases</h2>

          <Link
            href="/dashboard/buyer/purchases"
            className="flex items-center gap-1 text-sm font-semibold text-primary"
          >
            View all purchases
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {recentPurchases.length === 0 ? (
          <div className="py-12 text-center">
            <Package size={38} className="mx-auto text-base-content/30" />

            <h3 className="mt-4 font-bold">No purchases yet</h3>

            <p className="mt-2 text-sm text-base-content/60">
              Your purchased products will appear here.
            </p>

            <Link
              href="/explore-products"
              className="btn btn-primary btn-sm mt-5"
            >
              Explore products
            </Link>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-base-300">
            {recentPurchases.map((product) => (
              <div
                key={`${product.orderId}-${product.productId}`}
                className="flex flex-wrap items-center gap-3 rounded-lg px-2 py-4 transition-colors duration-200 hover:bg-primary/5 sm:flex-nowrap"
              >
                {product.thumbnail && (
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    loading="lazy"
                    className="h-14 w-20 shrink-0 rounded-lg object-cover sm:h-16 sm:w-24"
                  />
                )}

                <div className="min-w-0 flex-1">
                  <p className="font-bold">{product.name}</p>

                  <p className="mt-1 text-xs text-primary">
                    {product.categoryName}
                  </p>

                  <p className="mt-1 text-xs text-base-content/60">
                    By {product.sellerName}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-bold text-primary">
                    {formatMoney(product.priceInPaisa)}
                  </p>

                  <p className="mt-1 text-xs text-base-content/60">
                    {formatDate(product.purchasedAt)}
                  </p>

                  <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Purchased
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-6">
        <h2 className="text-lg font-bold">Recent completed orders</h2>

        {recentOrders.length === 0 ? (
          <p className="py-10 text-center text-sm text-base-content/60">
            You have no completed orders yet.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="table min-w-[640px]">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Products</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.orderId}
                    className="transition-colors duration-200 hover:bg-primary/5"
                  >
                    <td title={order.orderId} className="font-medium">
                      #{String(order.orderId).slice(-8)}
                    </td>

                    <td className="whitespace-nowrap">
                      {formatDate(order.paidAt)}
                    </td>

                    <td>{order.totalProducts}</td>

                    <td className="whitespace-nowrap font-bold">
                      {formatMoney(order.totalInPaisa)}
                    </td>

                    <td>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                        Paid
                      </span>
                    </td>

                    <td>
                      <Link
                        href={`/payment-result?orderId=${encodeURIComponent(
                          order.orderId,
                        )}`}
                        className="btn btn-ghost btn-xs text-primary"
                      >
                        View payment
                        <ArrowUpRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </DashboardOverviewMotion>
  );
};

export default BuyerOverviewAnalytics;
